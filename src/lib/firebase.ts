import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// For this demo/preview environment, we'll use a placeholder config if env vars aren't set.
// In a real deployment, these would come from process.env
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || "demo-api-key",
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || "demo-app.firebaseapp.com",
  projectId: process.env.FIREBASE_PROJECT_ID || "demo-app",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "demo-app.appspot.com",
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: process.env.FIREBASE_APP_ID || "1:123456789:web:abcdef",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
