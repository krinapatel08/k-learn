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
      model: "gemini-2.0-flash-exp",
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 4096,
      },
    });

    const prompt = `
You are an expert learning path designer. Create a comprehensive, personalized learning path based on the following information:

Background: ${request.background}
Current Skills: ${request.currentSkills}
Learning Goal: ${request.goal}
Timeline: ${request.timeline}

Please generate a structured learning path that:
1. Takes into account the user's current skill level and background
2. Provides a clear progression toward their stated goal
3. Fits within their specified timeline
4. Includes practical, actionable learning modules
5. Suggests high-quality, accessible resources (courses, books, articles, tutorials)
6. Breaks down complex topics into manageable modules

The response MUST be valid JSON that strictly follows this schema:
${LEARNING_PATH_SCHEMA}

Make sure to:
- Include realistic time estimates for each module
- Provide diverse resource types (online courses, books, tutorials, practice projects)
- Include real, accessible URLs for resources
- Make the path progressive (easier concepts first, building complexity)
- Include practical projects or exercises where applicable

Return ONLY the JSON response, no additional text or formatting.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    try {
      const learningPath = JSON.parse(text) as LearningPath;
      
      // Validate the response structure
      if (!learningPath.title || !learningPath.description || !learningPath.learning_modules) {
        throw new Error('Invalid learning path structure');
      }

      // Add completion tracking to modules
      learningPath.learning_modules = learningPath.learning_modules.map(module => ({
        ...module,
        completed: false
      }));

      return learningPath;
    } catch (parseError) {
      console.error('Failed to parse AI response:', text);
      throw new Error('Failed to parse learning path from AI response');
    }
  } catch (error) {
    console.error('Error generating learning path:', error);
    throw new Error('Failed to generate learning path. Please try again.');
  }
};