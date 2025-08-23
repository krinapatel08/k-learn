import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_API_KEY } from '../firebase.js';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export interface LearningModule {
  module_title: string;
  objective: string;
  topics: string[];
  estimated_time_weeks: number;
  resources: {
    name: string;
    link: string;
    type: string;
  }[];
  completed?: boolean; // Added for completion tracking
}

export interface LearningPath {
  id?: string; // Added for Firestore document ID
  title: string;
  description: string;
  learning_modules: LearningModule[];
  createdAt?: Date; // Added for sorting saved paths
}

export interface GeneratePathRequest {
  background: string;
  currentSkills: string;
  goal: string;
  timeline: string;
}

const LEARNING_PATH_SCHEMA = `
{
  "type": "OBJECT",
  "properties": {
    "title": { "type": "STRING", "description": "Overall title of the learning path" },
    "description": { "type": "STRING", "description": "Brief description of the path" },
    "learning_modules": {
      "type": "ARRAY",
      "items": {
        "type": "OBJECT",
        "properties": {
          "module_title": { "type": "STRING", "description": "Title of the learning module" },
          "objective": { "type": "STRING", "description": "Learning objective for this module" },
          "topics": {
            "type": "ARRAY",
            "items": { "type": "STRING", "description": "Specific topic to learn" }
          },
          "estimated_time_weeks": { "type": "NUMBER", "description": "Estimated weeks for this module" },
          "resources": {
            "type": "ARRAY",
            "items": {
              "type": "OBJECT",
              "properties": {
                "name": { "type": "STRING", "description": "Name of the resource" },
                "link": { "type": "STRING", "description": "URL for the resource" },
                "type": { "type": "STRING", "description": "Type of resource (e.g., course, book, article)" }
              },
              "required": ["name", "link", "type"]
            }
          }
        },
        "required": ["module_title", "objective", "topics", "estimated_time_weeks", "resources"]
      }
    }
  },
  "required": ["title", "description", "learning_modules"],
  "propertyOrdering": ["title", "description", "learning_modules"]
}
`;

export const generateLearningPath = async (request: GeneratePathRequest): Promise<LearningPath> => {
  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: {
        temperature: 0.3,
        topK: 20,
        topP: 0.8,
        maxOutputTokens: 4096,
        responseMimeType: "application/json",
      },
    });

    const prompt = `
Create a comprehensive, personalized learning path based on the following information:

Background: ${request.background}
Current Skills: ${request.currentSkills}
Learning Goal: ${request.goal}
Timeline: ${request.timeline}

Generate a structured learning path with the following requirements:
1. Take into account the user's current skill level and background
2. Provide clear progression toward their stated goal  
3. Fit within their specified timeline
4. Include practical, actionable learning modules
5. Suggest high-quality, accessible resources with real URLs
6. Break down complex topics into manageable modules
7. Make the path progressive (easier concepts first)

IMPORTANT: Return ONLY valid JSON following this exact structure:
{
  "title": "String - Overall title of the learning path",
  "description": "String - Brief description of the path", 
  "learning_modules": [
    {
      "module_title": "String - Title of the learning module",
      "objective": "String - Learning objective for this module", 
      "topics": ["String array - Specific topics to learn"],
      "estimated_time_weeks": "Number - Estimated weeks for this module",
      "resources": [
        {
          "name": "String - Name of the resource",
          "link": "String - URL for the resource", 
          "type": "String - Type of resource (course, book, article, tutorial)"
        }
      ]
    }
  ]
}

Ensure all resources have real, accessible URLs and provide 3-5 modules maximum.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();

    // Clean up the response - remove markdown formatting if present
    if (text.startsWith('```json')) {
      text = text.replace(/```json\n/, '').replace(/\n```$/, '');
    } else if (text.startsWith('```')) {
      text = text.replace(/```\n/, '').replace(/\n```$/, '');
    }

    try {
      const learningPath = JSON.parse(text) as LearningPath;
      
      // Validate the response structure
      if (!learningPath.title || !learningPath.description || !learningPath.learning_modules) {
        console.error('Invalid learning path structure:', learningPath);
        throw new Error('Invalid learning path structure returned from AI');
      }

      // Validate modules structure
      if (!Array.isArray(learningPath.learning_modules) || learningPath.learning_modules.length === 0) {
        throw new Error('Learning modules must be a non-empty array');
      }

      // Add completion tracking to modules and validate each module
      learningPath.learning_modules = learningPath.learning_modules.map((module, index) => {
        if (!module.module_title || !module.objective || !Array.isArray(module.topics) || 
            typeof module.estimated_time_weeks !== 'number' || !Array.isArray(module.resources)) {
          throw new Error(`Invalid module structure at index ${index}`);
        }
        return {
          ...module,
          completed: false
        };
      });

      return learningPath;
    } catch (parseError) {
      console.error('Failed to parse AI response:', text);
      console.error('Parse error:', parseError);
      throw new Error('AI returned invalid JSON format. Please try again.');
    }
  } catch (error) {
    console.error('Error generating learning path:', error);
    if (error instanceof Error) {
      throw new Error(`Failed to generate learning path: ${error.message}`);
    }
    throw new Error('Failed to generate learning path. Please check your internet connection and try again.');
  }
};