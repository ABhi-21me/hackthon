import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { ZodError } from "zod";
import { 
  insertUserSchema, 
  insertSkillSchema, 
  insertCareerPathSchema,
  insertAiCloneSchema,
  insertChatMessageSchema 
} from "@shared/schema";
import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";

// Initialize Gemini
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY not found in environment variables!");
}
console.log("Initializing Gemini with key:", GEMINI_API_KEY ? "Available" : "Not available");
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Configure safety settings for Gemini
const safetySettings = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
];

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already taken" });
      }
      
      const existingEmail = await storage.getUserByEmail(userData.email);
      if (existingEmail) {
        return res.status(400).json({ message: "Email already in use" });
      }
      
      const user = await storage.createUser(userData);
      
      // Don't return the password in the response
      const { password, ...userWithoutPassword } = user;
      res.status(201).json(userWithoutPassword);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create user" });
      }
    }
  });
  
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
      }
      
      const user = await storage.getUserByUsername(username);
      
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      
      // Don't return the password in the response
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });
  
  // User routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Don't return the password in the response
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });
  
  app.patch("/api/users/:id", async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const userData = req.body;
      
      // Don't allow password updates through this endpoint
      if (userData.password) {
        delete userData.password;
      }
      
      const updatedUser = await storage.updateUser(userId, userData);
      
      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Don't return the password in the response
      const { password, ...userWithoutPassword } = updatedUser;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ message: "Failed to update user" });
    }
  });
  
  // Skills routes
  app.get("/api/users/:userId/skills", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const skills = await storage.getSkills(userId);
      res.json(skills);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch skills" });
    }
  });
  
  app.post("/api/skills", async (req, res) => {
    try {
      const skillData = insertSkillSchema.parse(req.body);
      const skill = await storage.createSkill(skillData);
      res.status(201).json(skill);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create skill" });
      }
    }
  });
  
  app.patch("/api/skills/:id", async (req, res) => {
    try {
      const skillId = parseInt(req.params.id);
      const skillData = req.body;
      
      const updatedSkill = await storage.updateSkill(skillId, skillData);
      
      if (!updatedSkill) {
        return res.status(404).json({ message: "Skill not found" });
      }
      
      res.json(updatedSkill);
    } catch (error) {
      res.status(500).json({ message: "Failed to update skill" });
    }
  });
  
  app.delete("/api/skills/:id", async (req, res) => {
    try {
      const skillId = parseInt(req.params.id);
      const success = await storage.deleteSkill(skillId);
      
      if (!success) {
        return res.status(404).json({ message: "Skill not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete skill" });
    }
  });
  
  // Career paths routes
  app.get("/api/users/:userId/career-path", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const careerPath = await storage.getCareerPath(userId);
      
      if (!careerPath) {
        return res.status(404).json({ message: "Career path not found" });
      }
      
      res.json(careerPath);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch career path" });
    }
  });
  
  app.post("/api/career-paths", async (req, res) => {
    try {
      const careerPathData = insertCareerPathSchema.parse(req.body);
      const careerPath = await storage.createCareerPath(careerPathData);
      res.status(201).json(careerPath);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create career path" });
      }
    }
  });
  
  app.patch("/api/career-paths/:id", async (req, res) => {
    try {
      const careerPathId = parseInt(req.params.id);
      const careerPathData = req.body;
      
      const updatedCareerPath = await storage.updateCareerPath(careerPathId, careerPathData);
      
      if (!updatedCareerPath) {
        return res.status(404).json({ message: "Career path not found" });
      }
      
      res.json(updatedCareerPath);
    } catch (error) {
      res.status(500).json({ message: "Failed to update career path" });
    }
  });
  
  // AI Clone routes
  app.get("/api/users/:userId/ai-clone", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const aiClone = await storage.getAiClone(userId);
      
      if (!aiClone) {
        return res.status(404).json({ message: "AI Clone not found" });
      }
      
      res.json(aiClone);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch AI Clone" });
    }
  });
  
  app.post("/api/ai-clones", async (req, res) => {
    try {
      const aiCloneData = insertAiCloneSchema.parse(req.body);
      const aiClone = await storage.createAiClone(aiCloneData);
      res.status(201).json(aiClone);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create AI Clone" });
      }
    }
  });
  
  app.patch("/api/ai-clones/:id", async (req, res) => {
    try {
      const aiCloneId = parseInt(req.params.id);
      const aiCloneData = req.body;
      
      const updatedAiClone = await storage.updateAiClone(aiCloneId, aiCloneData);
      
      if (!updatedAiClone) {
        return res.status(404).json({ message: "AI Clone not found" });
      }
      
      res.json(updatedAiClone);
    } catch (error) {
      res.status(500).json({ message: "Failed to update AI Clone" });
    }
  });
  
  // Opportunity routes
  app.get("/api/opportunities", async (req, res) => {
    try {
      const opportunities = await storage.getOpportunities();
      
      // Expand company information for each opportunity
      const expandedOpportunities = await Promise.all(
        opportunities.map(async (opportunity) => {
          const company = await storage.getCompany(opportunity.companyId);
          return { ...opportunity, company };
        })
      );
      
      res.json(expandedOpportunities);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch opportunities" });
    }
  });
  
  app.get("/api/opportunities/:id", async (req, res) => {
    try {
      const opportunityId = parseInt(req.params.id);
      const opportunity = await storage.getOpportunity(opportunityId);
      
      if (!opportunity) {
        return res.status(404).json({ message: "Opportunity not found" });
      }
      
      const company = await storage.getCompany(opportunity.companyId);
      
      res.json({ ...opportunity, company });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch opportunity" });
    }
  });
  
  // Company routes
  app.get("/api/companies", async (req, res) => {
    try {
      const companies = await storage.getCompanies();
      res.json(companies);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch companies" });
    }
  });
  
  app.get("/api/companies/:id", async (req, res) => {
    try {
      const companyId = parseInt(req.params.id);
      const company = await storage.getCompany(companyId);
      
      if (!company) {
        return res.status(404).json({ message: "Company not found" });
      }
      
      res.json(company);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch company" });
    }
  });
  
  app.get("/api/companies/:id/opportunities", async (req, res) => {
    try {
      const companyId = parseInt(req.params.id);
      const opportunities = await storage.getOpportunitiesByCompany(companyId);
      res.json(opportunities);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch company opportunities" });
    }
  });
  
  // Achievement routes
  app.get("/api/users/:userId/achievements", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const achievements = await storage.getAchievements(userId);
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch achievements" });
    }
  });
  
  // Badge routes
  app.get("/api/badges", async (req, res) => {
    try {
      const badges = await storage.getBadges();
      res.json(badges);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch badges" });
    }
  });
  
  app.get("/api/users/:userId/badges", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const userBadges = await storage.getUserBadges(userId);
      res.json(userBadges);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user badges" });
    }
  });
  
  // Chat routes
  app.get("/api/users/:userId/chat", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const messages = await storage.getChatMessages(userId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch chat messages" });
    }
  });
  
  app.post("/api/chat", async (req, res) => {
    console.log("Received chat request:", req.body);
    
    try {
      const messageData = insertChatMessageSchema.parse(req.body);
      
      // Save user message
      const savedMessage = await storage.createChatMessage(messageData);
      console.log("Saved user message:", savedMessage);
      
      // Generate response with Gemini when it's a user message
      if (messageData.sender === 'user') {
        try {
          console.log("Generating AI response with Gemini for:", messageData.content);
          
          // Simplified approach - handle API requests with more robust error handling
          try {
            // Make sure the API key is valid
            if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "demo-key") {
              throw new Error("Invalid or missing Gemini API key");
            }
            
            // Get the generative model (Gemini 1.5 Flash)
            const model = genAI.getGenerativeModel({
              model: "gemini-1.5-flash",
              generationConfig: {
                temperature: 0.7,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 1024,
              },
              safetySettings,
            });
            
            const systemPrompt = "You are an AI career assistant named Career Guide AI. Your role is to provide personalized career guidance, learning recommendations, and professional development advice. Keep responses concise and focused. Be helpful, motivational, and professional.";
            
            // Combine the system prompt with the user query
            const fullPrompt = `${systemPrompt}\n\nUser query: ${messageData.content}\n\nYour response:`;
            
            // Generate content
            console.log("Sending request to Gemini API");
            const result = await model.generateContent(fullPrompt);
            
            if (!result) {
              throw new Error("No result returned from Gemini API");
            }
            
            const response = await result.response;
            
            if (!response) {
              throw new Error("No response object in Gemini result");
            }
            
            const aiMessageContent = response.text();
            
            if (!aiMessageContent) {
              throw new Error("Empty text in Gemini response");
            }
            
            console.log("Received response from Gemini:", aiMessageContent.substring(0, 50) + "...");
            
            // Save AI response
            const aiResponse = await storage.createChatMessage({
              userId: messageData.userId,
              sender: 'ai',
              content: aiMessageContent
            });
            
            // Return both messages
            return res.status(201).json([savedMessage, aiResponse]);
          } catch (apiError: any) {
            console.error("Gemini API error details:", apiError);
            
            // Create a fallback response with more specific error information
            const errorMessage = `I'm having trouble generating a response due to a technical issue: ${apiError?.message || "Unknown error"}. Please try again with a different question.`;
            
            const aiResponse = await storage.createChatMessage({
              userId: messageData.userId,
              sender: 'ai',
              content: errorMessage
            });
            
            return res.status(201).json([savedMessage, aiResponse]);
          }
        } catch (error) {
          console.error("Critical error in AI chat generation:", error);
          
          // If everything fails, return a default message
          const aiResponse = await storage.createChatMessage({
            userId: messageData.userId,
            sender: 'ai',
            content: "I encountered an unexpected error. Please try again with a different question or check your connection."
          });
          
          return res.status(201).json([savedMessage, aiResponse]);
        }
      } else {
        // For non-user messages, just return the saved message
        return res.status(201).json(savedMessage);
      }
    } catch (error) {
      console.error("Error in chat endpoint:", error);
      
      if (error instanceof ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        return res.status(500).json({ message: "Failed to send message" });
      }
    }
  });
  
  // Create demo account if it doesn't exist
  try {
    const demoUser = await storage.getUserByUsername("demo");
    
    if (!demoUser) {
      const user = await storage.createUser({
        username: "demo",
        password: "password",
        email: "demo@careerforge.ai",
        firstName: "James",
        lastName: "Doe",
        profilePicture: "https://via.placeholder.com/150"
      });
      
      // Update user level and points
      await storage.updateUser(user.id, {
        careerPoints: 2458,
        level: 8
      });
      
      // Add skills
      await storage.createSkill({
        userId: user.id,
        name: "React",
        category: "Frontend",
        proficiency: 85,
        isVerified: true
      });
      
      await storage.createSkill({
        userId: user.id,
        name: "TypeScript",
        category: "Development",
        proficiency: 80,
        isVerified: true
      });
      
      await storage.createSkill({
        userId: user.id,
        name: "Node.js",
        category: "Backend",
        proficiency: 70,
        isVerified: true
      });
      
      // Create career path
      await storage.createCareerPath({
        userId: user.id,
        currentRole: "Junior Developer",
        targetRole: "Technical Lead",
        timeframe: 36, // 3 years
        milestones: [
          {
            title: "Senior Developer",
            description: "Become a senior developer with expertise in frontend technologies",
            completed: false,
            estimatedTimeToReach: 18 // 1.5 years
          },
          {
            title: "Technical Lead",
            description: "Lead technical decisions and mentor junior developers",
            completed: false,
            estimatedTimeToReach: 36 // 3 years
          }
        ],
        skillGaps: [
          {
            name: "Team Leadership",
            priority: "High",
            currentLevel: 35,
            targetLevel: 80,
            actions: ["Lead a small project team", "Take leadership course"]
          },
          {
            name: "System Architecture",
            priority: "Medium",
            currentLevel: 60,
            targetLevel: 90,
            actions: ["Complete system design course", "Contribute to architecture decisions"]
          }
        ]
      });
      
      // Create AI clone
      await storage.createAiClone({
        userId: user.id,
        currentRole: "Junior Developer",
        projections: [
          {
            years: 2,
            role: "Senior Developer",
            skills: [
              { name: "React", level: 95 },
              { name: "TypeScript", level: 90 },
              { name: "Team Leadership", level: 70 }
            ]
          },
          {
            years: 5,
            role: "Technical Lead",
            skills: [
              { name: "System Architecture", level: 85 },
              { name: "Team Leadership", level: 90 },
              { name: "Project Management", level: 80 }
            ]
          }
        ]
      });
      
      // Add achievements
      await storage.createAchievement({
        userId: user.id,
        name: "Code Master",
        description: "Completed 5 coding challenges",
        icon: "ri-code-box-line",
        pointsAwarded: 250
      });
      
      await storage.createAchievement({
        userId: user.id,
        name: "Knowledge Seeker",
        description: "Finished React Advanced course",
        icon: "ri-book-read-line",
        pointsAwarded: 350
      });
      
      await storage.createAchievement({
        userId: user.id,
        name: "Team Player",
        description: "Connected with 3 new professionals",
        icon: "ri-group-line",
        pointsAwarded: 100
      });
      
      // Add user badges
      const frontendBadge = (await storage.getBadges())[0]; // Front-end Pro
      const backendBadge = (await storage.getBadges())[1]; // Backend Basics
      const networkerBadge = (await storage.getBadges())[2]; // Networker
      const gitBadge = (await storage.getBadges())[3]; // Git Master
      
      await storage.createUserBadge({
        userId: user.id,
        badgeId: frontendBadge.id
      });
      
      await storage.createUserBadge({
        userId: user.id,
        badgeId: backendBadge.id
      });
      
      await storage.createUserBadge({
        userId: user.id,
        badgeId: networkerBadge.id
      });
      
      await storage.createUserBadge({
        userId: user.id,
        badgeId: gitBadge.id
      });
      
      // Add chat messages
      await storage.createChatMessage({
        userId: user.id,
        sender: "ai",
        content: "Welcome back, James! Based on your recent progress, I've identified some learning opportunities to help you reach your goal of becoming a Technical Lead. Would you like to see them?"
      });
      
      await storage.createChatMessage({
        userId: user.id,
        sender: "user",
        content: "Yes, please show me those opportunities."
      });
      
      await storage.createChatMessage({
        userId: user.id,
        sender: "ai",
        content: "Great! I recommend these learning paths to develop your leadership skills:\n\n- \"Team Leadership for Developers\" course\n- \"System Architecture Fundamentals\" certification\n- Join the \"Tech Lead Mentorship Program\"\n\nWould you like me to enroll you in any of these programs?"
      });
    }
  } catch (error) {
    console.error("Failed to create demo user:", error);
  }

  const httpServer = createServer(app);
  return httpServer;
}
