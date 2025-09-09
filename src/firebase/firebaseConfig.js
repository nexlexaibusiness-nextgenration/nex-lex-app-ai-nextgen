// src/firebaseConfig.js

// Import the functions you need from the Firebase SDKs
// Make sure getApps and getApp are imported here
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";       // Import for Firebase Authentication
import { getFirestore } from "firebase/firestore"; // Import for Cloud Firestore
// import { getAnalytics } from "firebase/analytics"; // TEMPORARILY COMMENTED OUT to avoid API key error
import { getStorage } from "firebase/storage"; // IMPORTANT: Added for Cloud Storage

// Your web app's Firebase configuration
const firebaseConfig = {
  // Use your ACTUAL project configuration values here.
  // These are the ones you previously provided and should be correct.
  apiKey: "AIzaSyB8Si59O4FprOMtxsyNDwFQu1s5roFASWI",
  authDomain: "nexis-lexis-ai-business-app.firebaseapp.com",
  projectId: "nexis-lexis-ai-business-app",
  // IMPORTANT: Ensure this is your US-region bucket if you're on the Spark plan.
  // Using '.appspot.com' is typically the default bucket name.
  storageBucket: "nexis-lexis-ai-business-app.appspot.com",
  messagingSenderId: "881015098096",
  appId: "1:881015098096:web:888e4ed0567d6f71019035",
  measurementId: "G-Z8EQH4ZL3Z" // Keep if you use Analytics
};

// Initialize Firebase App safely
// This is the CRUCIAL line that prevents the 'duplicate-app' error.
// It checks if an app already exists before initializing a new one.
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Firebase services and export them
const auth = getAuth(app);       // Initialize Firebase Authentication
const db = getFirestore(app);    // Initialize Cloud Firestore
const storage = getStorage(app); // IMPORTANT: Initialize Cloud Storage
// const analytics = getAnalytics(app); // TEMPORARILY COMMENTED OUT

// Export the initialized services so you can use them throughout your app
// Make sure all necessary services (auth, db, storage) are exported.
// 'analytics' is removed from export as it's temporarily disabled
export { auth, db, storage }; // Export only working services for now

// REMINDER: You will need to re-enable Analytics and fix its API key issue later
// to get full functionality if you intend to use Google Analytics for Firebase.
