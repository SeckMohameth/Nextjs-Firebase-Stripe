/**
 * Firebase Configuration and Initialization
 *
 * This file sets up Firebase services for the application:
 * - Authentication (for user sign-in/sign-up)
 * - Firestore (for database operations)
 *
 * Environment variables are required in .env.local
 * Get these from your Firebase Console: https://console.firebase.google.com/
 */

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

/**
 * Firebase project configuration object
 * All values come from environment variables for security
 * NEXT_PUBLIC_ prefix makes these available in the browser
 */
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

/**
 * Initialize Firebase App
 * Check if app already exists to prevent multiple initializations
 * This is important for Next.js hot-reloading during development
 */
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

/**
 * Initialize Firebase Authentication
 * Used for user sign-in, sign-up, and session management
 */
const auth = getAuth(app);

/**
 * Initialize Firestore Database
 * Used for storing and retrieving application data
 * Example: user profiles, subscription data, etc.
 */
const db = getFirestore(app);

// Export initialized services for use throughout the application
export { app, auth, db };
