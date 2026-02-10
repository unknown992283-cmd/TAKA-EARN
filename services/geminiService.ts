import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from '../types';

export const fetchDailyQuiz = async (): Promise<QuizQuestion[]> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("No API_KEY found. Falling back to mock data.");
      return getMockQuiz();
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate a 3-question general knowledge or Bangladesh-specific trivia quiz. Keep questions short.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: {
                type: Type.STRING,
                description: "The trivia question."
              },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "4 possible answers."
              },
              correctIndex: {
                type: Type.INTEGER,
                description: "The index (0-3) of the correct answer in the options array."
              }
            },
            propertyOrdering: ["question", "options", "correctIndex"]
          }
        }
      }
    });

    const jsonText = response.text;
    if (jsonText) {
      const parsed = JSON.parse(jsonText);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as QuizQuestion[];
      }
    }
    return getMockQuiz();

  } catch (error) {
    console.error("Gemini API Error:", error);
    return getMockQuiz();
  }
};

const getMockQuiz = (): QuizQuestion[] => [
  {
    question: "What is the capital of Bangladesh?",
    options: ["Dhaka", "Chittagong", "Sylhet", "Rajshahi"],
    correctIndex: 0
  },
  {
    question: "Which river is the longest in Bangladesh?",
    options: ["Padma", "Meghna", "Jamuna", "Brahmaputra"],
    correctIndex: 1
  },
  {
    question: "In which year did Bangladesh become independent?",
    options: ["1947", "1952", "1971", "1990"],
    correctIndex: 2
  }
];
