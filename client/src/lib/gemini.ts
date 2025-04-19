import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";

// We'll use the real Gemini API since we have a valid API key
const isMockMode = false;

// Initialize the Gemini API with fallback to mock mode
let genAI: GoogleGenerativeAI;

try {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey || apiKey === "mock-key") {
    console.log("No valid Gemini API key found, using mock mode");
    genAI = new GoogleGenerativeAI("mock-key");
  } else {
    genAI = new GoogleGenerativeAI(apiKey);
  }
} catch (error) {
  console.error("Error initializing Gemini:", error);
  genAI = new GoogleGenerativeAI("mock-key");
}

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

export async function generateCareerAdvice(prompt: string) {
  console.log("Generating career advice for prompt:", prompt);
  
  // Always use mock data if in mock mode
  if (isMockMode) {
    console.log("Using mock data for career advice");
    if (prompt.toLowerCase().includes("learning") || prompt.toLowerCase().includes("skills")) {
      return "To enhance your skills in web development, I recommend focusing on these three areas: 1) Modern JavaScript frameworks like React and Vue, 2) Backend technologies such as Node.js and Express, and 3) Database design with both SQL and NoSQL solutions. Udemy and Coursera offer excellent courses in these areas. Consider creating a project that integrates all these technologies to build practical experience.";
    } else if (prompt.toLowerCase().includes("interview")) {
      return "For tech interviews, prepare by practicing coding problems on platforms like LeetCode, studying system design principles, and rehearsing your answers to behavioral questions. Research the company thoroughly and prepare questions that demonstrate your knowledge of their products and culture. Remember to highlight not just your technical skills but also your communication abilities and problem-solving approach.";
    } else {
      return "Based on your current skills and experience, I suggest exploring roles in Product Management that combine your technical knowledge with strategic thinking. This career path offers growth opportunities and leverages your existing expertise while developing new management skills. Consider taking a product management certification to make this transition smoother.";
    }
  }
  
  try {
    // Simpler approach - just generate content directly instead of chat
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
    
    const systemPrompt = "You are an AI career assistant named Career Guide AI. Your role is to provide personalized career guidance, learning recommendations, and professional development advice. Be helpful, motivational, and professional. ";
    
    // Combine the system prompt with the user query
    const fullPrompt = `${systemPrompt}\n\nUser query: ${prompt}\n\nYour response:`;
    
    // Generate content
    console.log("Sending request to Gemini with prompt:", fullPrompt.substring(0, 50) + "...");
    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const responseText = response.text();
    console.log("Received response from Gemini");
    
    return responseText || "I couldn't generate career advice at the moment. Please try again later.";
  } catch (error) {
    console.error("Error generating career advice:", error);
    // Provide more detailed error information for debugging
    if (error instanceof Error) {
      console.error("Error details:", error.message);
      console.error("Error stack:", error.stack);
    }
    
    // Fallback to mock data in case of error
    if (prompt.toLowerCase().includes("learning") || prompt.toLowerCase().includes("skills")) {
      return "To enhance your skills in web development, I recommend focusing on these three areas: 1) Modern JavaScript frameworks like React and Vue, 2) Backend technologies such as Node.js and Express, and 3) Database design with both SQL and NoSQL solutions. Udemy and Coursera offer excellent courses in these areas. Consider creating a project that integrates all these technologies to build practical experience.";
    } else {
      return "I'm having trouble connecting to my knowledge base right now. Based on common career advice, I'd suggest exploring roles that align with your strengths and interests, while continuously developing your skills through online courses and hands-on projects.";
    }
  }
}

export async function generateCareerPathProjection(
  currentRole: string,
  skills: { name: string; proficiency: number }[],
  targetRole: string,
  timeframe: number
) {
  // Always return mock data in the client-side mock mode
  if (isMockMode) {
    console.log("Using mock data for career path projection");
    return {
      projections: [
        {
          years: 2,
          role: "Senior " + currentRole,
          skills: skills.map(skill => ({
            name: skill.name,
            level: Math.min(skill.proficiency + 15, 100)
          }))
        },
        {
          years: 5,
          role: targetRole || "Tech Lead",
          skills: skills.map(skill => ({
            name: skill.name,
            level: Math.min(skill.proficiency + 30, 100)
          }))
        }
      ],
      skillGaps: [
        {
          name: "Leadership",
          priority: "High",
          currentLevel: 30,
          targetLevel: 80,
          actions: ["Take a leadership course", "Lead a small team project"]
        },
        {
          name: "Communication",
          priority: "Medium",
          currentLevel: 50,
          targetLevel: 90,
          actions: ["Join Toastmasters", "Practice presenting at team meetings"]
        }
      ]
    };
  }
  
  try {
    // Get the generative model (Gemini 1.5 Flash)
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const skillsText = skills.map(skill => `${skill.name} (${skill.proficiency}% proficiency)`).join(", ");
    
    const prompt = `
      Based on the following information, generate a career path projection and identify skill gaps:
      
      Current Role: ${currentRole}
      Current Skills: ${skillsText}
      Target Role: ${targetRole}
      Timeframe: ${timeframe} months
      
      Please provide:
      1. Career projections at 2 years and 5 years with expected roles and skill levels
      2. Skill gaps analysis with priority levels, current and target levels, and suggested actions
      
      Format the response as JSON with these properties:
      - projections: array of objects with years, role, and skills (array of objects with name and level)
      - skillGaps: array of objects with name, priority, currentLevel, targetLevel, and actions (array of strings)
    `;

    // Set a structured format instruction
    const structuredPrompt = `${prompt}\n\nPlease respond with valid JSON only, in this exact format:
    {
      "projections": [
        {"years": 2, "role": "Example Role", "skills": [{"name": "Skill1", "level": 70}, {"name": "Skill2", "level": 85}]},
        {"years": 5, "role": "Example Role 2", "skills": [{"name": "Skill1", "level": 90}, {"name": "Skill2", "level": 95}]}
      ],
      "skillGaps": [
        {"name": "Gap1", "priority": "High", "currentLevel": 30, "targetLevel": 80, "actions": ["Action1", "Action2"]},
        {"name": "Gap2", "priority": "Medium", "currentLevel": 50, "targetLevel": 90, "actions": ["Action1", "Action2"]}
      ]
    }`;

    // Send the prompt to the model
    const result = await model.generateContent(structuredPrompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response (handling potential text before/after the JSON)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const jsonString = jsonMatch ? jsonMatch[0] : "{}";
    
    try {
      const parsedResult = JSON.parse(jsonString);
      
      return {
        projections: parsedResult.projections || [],
        skillGaps: parsedResult.skillGaps || []
      };
    } catch (parseError) {
      console.error("Error parsing JSON from Gemini response:", parseError);
      throw new Error("Invalid JSON response from Gemini");
    }
  } catch (error) {
    console.error("Error generating career path projection:", error);
    // Fallback to mock data if an error occurs
    return {
      projections: [
        {
          years: 2,
          role: "Senior " + currentRole,
          skills: skills.map(skill => ({
            name: skill.name,
            level: Math.min(skill.proficiency + 15, 100)
          }))
        },
        {
          years: 5,
          role: targetRole || "Tech Lead",
          skills: skills.map(skill => ({
            name: skill.name,
            level: Math.min(skill.proficiency + 30, 100)
          }))
        }
      ],
      skillGaps: [
        {
          name: "Leadership",
          priority: "High",
          currentLevel: 30,
          targetLevel: 80,
          actions: ["Take a leadership course", "Lead a small team project"]
        },
        {
          name: "Communication",
          priority: "Medium",
          currentLevel: 50,
          targetLevel: 90,
          actions: ["Join Toastmasters", "Practice presenting at team meetings"]
        }
      ]
    };
  }
}

export async function generateResumeFeedback(
  resumeData: {
    skills: string[];
    experience: string[];
    education: string[];
    certifications: string[];
  }
) {
  // Always return mock data in client-side mock mode
  if (isMockMode) {
    console.log("Using mock data for resume feedback");
    return {
      strength: "Moderate",
      scores: [
        { category: "Technical Skills", score: 75 },
        { category: "Experience", score: 70 },
        { category: "Education", score: 80 },
        { category: "Certifications", score: 60 }
      ],
      suggestions: ["Add more specific technical skills", "Quantify your achievements"]
    };
  }
  
  try {
    // Get the generative model (Gemini 1.5 Flash)
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = `
      Provide feedback on this resume data:
      
      Skills: ${resumeData.skills.join(", ")}
      Experience: ${resumeData.experience.join(", ")}
      Education: ${resumeData.education.join(", ")}
      Certifications: ${resumeData.certifications.join(", ")}
      
      Please evaluate and return:
      1. Overall resume strength rating (Weak, Moderate, Strong, Excellent)
      2. Scores for each category (0-100)
      3. Specific improvement suggestions
      
      Format as JSON with these properties:
      - strength: string (overall rating)
      - scores: array of objects with category and score
      - suggestions: array of strings with specific suggestions
    `;

    // Set a structured format instruction
    const structuredPrompt = `${prompt}\n\nPlease respond with valid JSON only, in this exact format:
    {
      "strength": "Moderate",
      "scores": [
        {"category": "Technical Skills", "score": 75},
        {"category": "Experience", "score": 70},
        {"category": "Education", "score": 80},
        {"category": "Certifications", "score": 60}
      ],
      "suggestions": ["Suggestion 1", "Suggestion 2", "Suggestion 3"]
    }`;

    // Send the prompt to the model
    const result = await model.generateContent(structuredPrompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response (handling potential text before/after the JSON)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const jsonString = jsonMatch ? jsonMatch[0] : "{}";
    
    try {
      const parsedResult = JSON.parse(jsonString);
      
      return {
        strength: parsedResult.strength || "Moderate",
        scores: parsedResult.scores || [
          { category: "Technical Skills", score: 75 },
          { category: "Experience", score: 70 },
          { category: "Education", score: 80 },
          { category: "Certifications", score: 60 }
        ],
        suggestions: parsedResult.suggestions || ["Add more specific technical skills", "Quantify your achievements"]
      };
    } catch (parseError) {
      console.error("Error parsing JSON from Gemini response:", parseError);
      throw new Error("Invalid JSON response from Gemini");
    }
  } catch (error) {
    console.error("Error generating resume feedback:", error);
    return {
      strength: "Moderate",
      scores: [
        { category: "Technical Skills", score: 75 },
        { category: "Experience", score: 70 },
        { category: "Education", score: 80 },
        { category: "Certifications", score: 60 }
      ],
      suggestions: ["Add more specific technical skills", "Quantify your achievements"]
    };
  }
}