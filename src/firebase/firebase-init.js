// src/firebaseConfig.js
console.log("firebaseConfig.js is being read!"); // <--- ADDED FOR DEBUGGING

import { initializeApp, getApps, getApp } from 'firebase/app'; // Import getApps and getApp
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your Firebase project's configuration
const firebaseConfig = {
  // !!! IMPORTANT: Replace these placeholder values with your ACTUAL project details !!!
  // You can find these in your Firebase Console -> Project settings -> General tab -> Your apps section
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",

  // !!! IMPORTANT: Ensure this 'storageBucket' is the name of your new US-region bucket !!!
  // E.g., 'your-project-id.appspot.com' if it's the default and in a US region,
  // or the name of a new US-based bucket you created.
  storageBucket: "YOUR_NEW_US_BUCKET_NAME.appspot.com",

  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID", // Only if you enabled Google Analytics
};

// Initialize Firebase App safely
// This line checks if a Firebase app named '[DEFAULT]' already exists.
// If not, it initializes a new one; otherwise, it gets the existing one.
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Firebase services using the 'app' instance
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Export the initialized services for use throughout your application
export { auth, db, storage };


