/**
 * Stripe Server-Side Configuration
 *
 * This file initializes the Stripe SDK for server-side operations.
 * IMPORTANT: This should ONLY be used in API routes or server components.
 * Never use this in client-side code as it exposes your secret key.
 *
 * For client-side Stripe operations, use @stripe/stripe-js instead.
 *
 * Get your Stripe secret key from: https://dashboard.stripe.com/apikeys
 */

import Stripe from 'stripe';

/**
 * Validate that the Stripe secret key is configured
 * This prevents runtime errors and provides clear feedback
 */
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set in environment variables');
}

/**
 * Initialize Stripe with your secret key
 *
 * @param apiVersion - Specifies which Stripe API version to use
 * @param typescript - Enables TypeScript support for better type safety
 */
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-12-18.acacia', // Lock to a specific API version for consistency
  typescript: true, // Enable TypeScript types
});
