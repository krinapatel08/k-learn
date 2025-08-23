import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_API_KEY } from '../firebase.js';

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Quiz {
  title: string;
  description: string;
  questions: QuizQuestion[];
  totalScore: number;
}

export interface TutorResponse {
  response: string;
  suggestions: string[];
  resources?: {
    name: string;
    link: string;
    type: string;
  }[];
}

export const generateQuiz = async (topic: string, difficulty: 'easy' | 'medium' | 'hard' = 'medium', numQuestions: number = 5): Promise<Quiz> => {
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
Generate a quiz about "${topic}" with the following specifications:
- Difficulty level: ${difficulty}
- Number of questions: ${numQuestions}
- Each question should have 4 multiple choice options
- Include explanations for correct answers
- Make questions practical and application-focused

Return ONLY valid JSON following this exact structure:
{
  "title": "String - Quiz title about the topic",
  "description": "String - Brief description of what the quiz covers",
  "questions": [
    {
      "id": "Number - Question ID starting from 1",
      "question": "String - The quiz question",
      "options": ["String array - 4 multiple choice options"],
      "correctAnswer": "Number - Index of correct answer (0-3)",
      "explanation": "String - Explanation of why this answer is correct",
      "difficulty": "${difficulty}"
    }
  ],
  "totalScore": ${numQuestions * 10}
}

Make sure questions are engaging, educational, and test practical understanding of ${topic}.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();

    // Clean up the response
    if (text.startsWith('```json')) {
      text = text.replace(/```json\n/, '').replace(/\n```$/, '');
    } else if (text.startsWith('```')) {
      text = text.replace(/```\n/, '').replace(/\n```$/, '');
    }

    const quiz = JSON.parse(text) as Quiz;
    
    // Validate quiz structure
    if (!quiz.title || !quiz.questions || !Array.isArray(quiz.questions)) {
      throw new Error('Invalid quiz structure returned from AI');
    }

    return quiz;
  } catch (error) {
    console.error('Error generating quiz:', error);
    throw new Error('Failed to generate quiz. Please try again.');
  }
};

export const askTutor = async (question: string, context?: string): Promise<TutorResponse> => {
  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.9,
        maxOutputTokens: 2048,
        responseMimeType: "application/json",
      },
    });

    const contextText = context ? `Context: ${context}\n\n` : '';
    const prompt = `
You are an AI tutor for K-Learn. A student has asked you a question. Provide a helpful, educational response.

${contextText}Student Question: ${question}

Provide a comprehensive answer that:
1. Directly answers their question
2. Explains concepts clearly with examples
3. Offers practical suggestions for learning
4. Includes relevant resources when helpful

Return ONLY valid JSON following this exact structure:
{
  "response": "String - Your detailed answer to the student's question",
  "suggestions": ["String array - 3-5 practical learning suggestions related to the topic"],
  "resources": [
    {
      "name": "String - Resource name",
      "link": "String - URL to resource", 
      "type": "String - Type (article, video, course, documentation)"
    }
  ]
}

Be encouraging, clear, and educational in your response.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();

    // Clean up the response
    if (text.startsWith('```json')) {
      text = text.replace(/```json\n/, '').replace(/\n```$/, '');
    } else if (text.startsWith('```')) {
      text = text.replace(/```\n/, '').replace(/\n```$/, '');
    }

    const tutorResponse = JSON.parse(text) as TutorResponse;
    
    if (!tutorResponse.response || !tutorResponse.suggestions) {
      throw new Error('Invalid tutor response structure');
    }

    return tutorResponse;
  } catch (error) {
    console.error('Error getting tutor response:', error);
    throw new Error('Failed to get tutor response. Please try again.');
  }
};