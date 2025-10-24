/**
 * Authentication Context
 *
 * This file provides a React Context for managing authentication state
 * throughout the application. It wraps Firebase Auth functionality
 * and makes it easily accessible to all components.
 *
 * Usage:
 * 1. Wrap your app with <AuthProvider> in layout.tsx
 * 2. Use the useAuth() hook in any component to access auth state
 *
 * Example:
 * const { user, signIn, logout } = useAuth();
 */

'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';

/**
 * Type definition for the authentication context
 * Defines all values and methods available through useAuth()
 */
interface AuthContextType {
  user: User | null; // Current user object (null if not signed in)
  loading: boolean; // True while checking authentication state
  signUp: (email: string, password: string) => Promise<void>; // Create new account
  signIn: (email: string, password: string) => Promise<void>; // Sign in existing user
  signInWithGoogle: () => Promise<void>; // Sign in with Google OAuth
  logout: () => Promise<void>; // Sign out current user
}

/**
 * Create the authentication context
 * This will be provided to all child components
 */
const AuthContext = createContext<AuthContextType>({} as AuthContextType);

/**
 * Custom hook to use the auth context
 * Use this in your components instead of useContext(AuthContext)
 *
 * @example
 * const { user, signIn } = useAuth();
 */
export const useAuth = () => useContext(AuthContext);

/**
 * Authentication Provider Component
 * Wrap your app with this component to provide auth state to all children
 *
 * @param children - Child components that will have access to auth context
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  // Store the current user object (null if not authenticated)
  const [user, setUser] = useState<User | null>(null);

  // Track loading state (true while determining if user is signed in)
  const [loading, setLoading] = useState(true);

  /**
   * Set up authentication state listener
   * This runs once when the component mounts and listens for auth changes
   */
  useEffect(() => {
    /**
     * onAuthStateChanged is a Firebase listener that fires:
     * - On component mount (to get current user)
     * - When user signs in
     * - When user signs out
     * - When user token is refreshed
     */
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user); // Update user state
      setLoading(false); // Auth state has been determined
    });

    // Cleanup function: unsubscribe from listener when component unmounts
    return unsubscribe;
  }, []);

  /**
   * Create a new user account with email and password
   *
   * @param email - User's email address
   * @param password - User's password (min 6 characters)
   * @throws Error if email is already in use or password is too weak
   */
  const signUp = async (email: string, password: string) => {
    await createUserWithEmailAndPassword(auth, email, password);
    // Note: onAuthStateChanged will automatically update user state
  };

  /**
   * Sign in an existing user with email and password
   *
   * @param email - User's email address
   * @param password - User's password
   * @throws Error if credentials are invalid
   */
  const signIn = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
    // Note: onAuthStateChanged will automatically update user state
  };

  /**
   * Sign in with Google OAuth popup
   * Opens a popup window for Google sign-in
   *
   * @throws Error if user closes popup or denies permission
   */
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
    // Note: onAuthStateChanged will automatically update user state
  };

  /**
   * Sign out the current user
   * Clears all authentication state
   */
  const logout = async () => {
    await signOut(auth);
    // Note: onAuthStateChanged will automatically update user state to null
  };

  /**
   * Bundle all auth values and methods
   * These will be available to all components via useAuth()
   */
  const value = {
    user,
    loading,
    signUp,
    signIn,
    signInWithGoogle,
    logout,
  };

  // Provide the auth context to all child components
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
