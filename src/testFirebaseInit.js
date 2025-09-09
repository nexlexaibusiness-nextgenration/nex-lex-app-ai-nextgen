// src/testFirebaseInit.js - TEMPORARY FILE FOR TESTING ONLY
console.log("--- Loading testFirebaseInit.js ---"); // This log will help us confirm it's being read

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth'; // Import these to ensure full Firebase import
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your Firebase project's configuration
// !!! IMPORTANT: Replace these with your ACTUAL project details !!!
// These values come from your Firebase Console -> Project settings -> General tab -> Your apps section
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_NEW_US_BUCKET_NAME.appspot.com", // Ensure this is your US-region bucket
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID",
};

// Initialize Firebase App safely
// This line checks if a Firebase app named '[DEFAULT]' already exists.
// If not, it initializes a new one; otherwise, it gets the existing one.
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

console.log("Firebase App initialized successfully (hopefully)!");
console.log("App name:", app.name);

// Export the initialized services
// This allows other files (like App.jsx) to import 'auth', 'db', 'storage' directly
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };
