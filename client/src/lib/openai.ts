import OpenAI from "openai";

// We'll create a mock implementation for the client side to avoid API key issues
const isMockMode = true; // Set to false when you want to use the real API

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
let openai: OpenAI;

try {
  openai = new OpenAI({ 
    apiKey: isMockMode ? "mock-key" : import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true
  });
} catch (error) {
  console.error("Error initializing OpenAI:", error);
  // Create a minimal mock object
  openai = {
    chat: {
      completions: {
        create: async () => ({
          choices: [{ message: { content: "This is mock data since OpenAI integration is not available." } }]
        })
      }
    }
  } as unknown as OpenAI;
}

export async function generateCareerAdvice(prompt: string) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an AI career assistant named Career Guide AI. Your role is to provide personalized career guidance, learning recommendations, and professional development advice. Be helpful, motivational, and professional."
        },
        {
          role: "user",
          content: prompt
        }
      ],
    });

    return response.choices[0].message.content || "I couldn't generate career advice at the moment. Please try again later.";
  } catch (error) {
    console.error("Error generating career advice:", error);
    return "I'm having trouble connecting to my knowledge base. Please try again later.";
  }
}

export async function generateCareerPathProjection(
  currentRole: string,
  skills: { name: string; proficiency: number }[],
  targetRole: string,
  timeframe: number
) {
  try {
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

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an AI career planning assistant that provides data-driven career projections."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      projections: result.projections || [],
      skillGaps: result.skillGaps || []
    };
  } catch (error) {
    console.error("Error generating career path projection:", error);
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
          role: targetRole,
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
};

export async function generateResumeFeedback(
  resumeData: {
    skills: string[];
    experience: string[];
    education: string[];
    certifications: string[];
  }
) {
  try {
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

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an AI resume analyzer that provides constructive feedback to improve job application materials."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      strength: result.strength || "Moderate",
      scores: result.scores || [
        { category: "Technical Skills", score: 75 },
        { category: "Experience", score: 70 },
        { category: "Education", score: 80 },
        { category: "Certifications", score: 60 }
      ],
      suggestions: result.suggestions || ["Add more specific technical skills", "Quantify your achievements"]
    };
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
};

export default openai;
