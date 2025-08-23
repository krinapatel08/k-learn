import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your Firebase configuration
// Replace with your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyCK0THK5LznRi7lJ7LTXG3wUF24dIZG9L4",
  authDomain: "k-learn-b46f6.firebaseapp.com",
  projectId: "k-learn-b46f6",
  storageBucket: "k-learn-b46f6.firebasestorage.app",
  messagingSenderId: "1021938715740",
  appId: "1:1021938715740:web:ba6e60f8e1d85812746a99",
};

// Your Firebase project ID (used in Firestore paths)
export const firebaseAppId = "k-learn-b46f6";

// Initialize Firebase App
const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);

// Check Gemini API key
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  throw new Error('VITE_GEMINI_API_KEY is not defined. Please add it to your .env file.');
}

export { GEMINI_API_KEY };