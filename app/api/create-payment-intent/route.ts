/**
 * API Route: Create Stripe Payment Intent
 *
 * This endpoint creates a Payment Intent for one-time payments.
 * Unlike Checkout Sessions, Payment Intents give you more control
 * over the payment process and allow custom payment forms.
 *
 * Use Cases:
 * - One-time purchases
 * - Custom payment forms
 * - In-app checkout experiences
 *
 * @route POST /api/create-payment-intent
 */

import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(req: NextRequest) {
  try {
    // Parse request body - amount in dollars and optional currency
    const { amount, currency = 'usd' } = await req.json();

    // Validate that amount is provided
    if (!amount) {
      return NextResponse.json(
        { error: 'Amount is required' },
        { status: 400 }
      );
    }

    /**
     * Create a Payment Intent
     * This represents an intent to collect payment from a customer
     *
     * @see https://stripe.com/docs/api/payment_intents/create
     */
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, // Stripe uses cents, so $10.00 = 1000 cents
      currency, // ISO currency code (usd, eur, gbp, etc.)
      automatic_payment_methods: {
        enabled: true, // Automatically enable compatible payment methods
      },
    });

    /**
     * Return the client secret to the frontend
     * The client uses this to complete the payment with Stripe.js
     *
     * IMPORTANT: Never log or expose the full Payment Intent object
     * Only send the client_secret to the frontend
     */
    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (error: any) {
    // Log error for debugging
    console.error('Error creating payment intent:', error);
    // Return error to client
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
