/**
 * API Route: Stripe Webhook Handler
 *
 * This endpoint receives and processes events from Stripe.
 * Webhooks are critical for handling asynchronous payment events.
 *
 * Important Setup Steps:
 * 1. In Stripe Dashboard, create a webhook endpoint pointing to:
 *    https://yourdomain.com/api/webhook
 * 2. Select which events to listen to (see switch statement below)
 * 3. Copy the webhook signing secret to STRIPE_WEBHOOK_SECRET env variable
 *
 * For Local Testing:
 * - Use Stripe CLI: stripe listen --forward-to localhost:3000/api/webhook
 * - This gives you a temporary webhook secret for development
 *
 * Security:
 * - Always verify webhook signatures to prevent fake events
 * - Never trust the event data without verification
 *
 * @route POST /api/webhook
 * @see https://stripe.com/docs/webhooks
 */

import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { headers } from 'next/headers';

// Webhook signing secret from Stripe Dashboard
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: NextRequest) {
  try {
    // Get the raw request body (required for signature verification)
    const body = await req.text();

    // Get the Stripe signature from headers
    const signature = headers().get('stripe-signature')!;

    let event;

    /**
     * Verify the webhook signature
     * This ensures the event actually came from Stripe and wasn't tampered with
     */
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err: any) {
      console.error(`Webhook signature verification failed: ${err.message}`);
      return NextResponse.json(
        { error: `Webhook Error: ${err.message}` },
        { status: 400 }
      );
    }

    /**
     * Handle different event types
     * Each event type represents a different action in the payment lifecycle
     *
     * Common events:
     * - checkout.session.completed: Payment successful
     * - customer.subscription.updated: Subscription changed (plan, status, etc.)
     * - customer.subscription.deleted: Subscription cancelled
     * - invoice.payment_failed: Payment failed for subscription
     * - invoice.payment_succeeded: Recurring payment successful
     */
    switch (event.type) {
      case 'checkout.session.completed':
        // This fires when a customer completes the checkout process
        const session = event.data.object;
        console.log('Checkout session completed:', session.id);

        /**
         * TODO: Implement fulfillment logic here
         * Example:
         * - Update user's subscription status in Firestore
         * - Send welcome email
         * - Grant access to premium features
         *
         * const userId = session.metadata.userId;
         * await db.collection('users').doc(userId).update({
         *   subscriptionStatus: 'active',
         *   subscriptionId: session.subscription,
         *   customerId: session.customer,
         * });
         */
        break;

      case 'customer.subscription.updated':
        // This fires when a subscription is modified (upgraded, downgraded, etc.)
        const subscription = event.data.object;
        console.log('Subscription updated:', subscription.id);

        /**
         * TODO: Update subscription details in your database
         * Example:
         * - Update subscription tier
         * - Adjust feature access
         * - Update billing cycle
         */
        break;

      case 'customer.subscription.deleted':
        // This fires when a subscription is cancelled
        const deletedSubscription = event.data.object;
        console.log('Subscription deleted:', deletedSubscription.id);

        /**
         * TODO: Handle subscription cancellation
         * Example:
         * - Revoke premium access
         * - Send cancellation email
         * - Update user status to 'free'
         */
        break;

      default:
        // Log unhandled events for debugging
        console.log(`Unhandled event type: ${event.type}`);
    }

    // Always return 200 to acknowledge receipt
    // Stripe will retry failed webhooks, so respond quickly
    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
