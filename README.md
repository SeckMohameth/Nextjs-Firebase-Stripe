# Next.js + Firebase + Stripe Template

A complete, production-ready template for building modern web applications with authentication and payment processing.

## Features

- **Next.js 14** with App Router and TypeScript
- **Firebase Authentication** with email/password and Google sign-in
- **Stripe Payments** with subscription and one-time payment support
- **Tailwind CSS** for styling
- **Protected Routes** with authentication middleware
- **Responsive Design** optimized for all devices

## Tech Stack

- [Next.js 14](https://nextjs.org/) - React framework
- [Firebase](https://firebase.google.com/) - Authentication and database
- [Stripe](https://stripe.com/) - Payment processing
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling

## Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- A Firebase account and project
- A Stripe account

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Nextjs-Firebase-Stripe
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use an existing one)
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable "Email/Password" provider
   - Enable "Google" provider (optional)
4. Get your Firebase configuration:
   - Go to Project Settings > General
   - Scroll down to "Your apps" and click the web icon
   - Copy the configuration values

### 4. Set up Stripe

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/)
2. Get your API keys:
   - Go to Developers > API keys
   - Copy the Publishable key and Secret key
   - **Note:** Use test mode keys for development
3. Create products and prices:
   - Go to Products > Add product
   - Create your pricing plans
   - Copy the Price IDs

### 5. Configure environment variables

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Fill in your actual values:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id

# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 6. Update Stripe Price IDs

Edit `app/pricing/page.tsx` and replace the placeholder price IDs with your actual Stripe Price IDs:

```typescript
const plans = [
  {
    name: 'Starter',
    price: 9.99,
    priceId: 'price_your_actual_price_id', // Replace this
    // ...
  },
  // ... update all plans
];
```

### 7. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Setting up Stripe Webhooks

For production, you need to set up Stripe webhooks to handle payment events:

1. Install Stripe CLI (for local testing):
   ```bash
   brew install stripe/stripe-cli/stripe
   # or download from https://stripe.com/docs/stripe-cli
   ```

2. Login to Stripe CLI:
   ```bash
   stripe login
   ```

3. Forward webhooks to your local server:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhook
   ```

4. Copy the webhook signing secret and add it to `.env.local`:
   ```
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

5. For production, create a webhook endpoint in the Stripe Dashboard:
   - Go to Developers > Webhooks
   - Add endpoint: `https://yourdomain.com/api/webhook`
   - Select events to listen to:
     - `checkout.session.completed`
     - `customer.subscription.updated`
     - `customer.subscription.deleted`

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── create-checkout-session/  # Stripe checkout session
│   │   ├── create-payment-intent/    # Stripe payment intent
│   │   └── webhook/                   # Stripe webhook handler
│   ├── dashboard/                     # Protected dashboard page
│   ├── login/                         # Login page
│   ├── pricing/                       # Pricing/subscription page
│   ├── signup/                        # Sign up page
│   ├── layout.tsx                     # Root layout with AuthProvider
│   ├── page.tsx                       # Home page
│   └── globals.css                    # Global styles
├── components/
│   └── ProtectedRoute.tsx             # Route protection component
├── contexts/
│   └── AuthContext.tsx                # Firebase auth context
├── lib/
│   ├── firebase.ts                    # Firebase configuration
│   └── stripe.ts                      # Stripe configuration
└── .env.local                         # Environment variables (not in git)
```

## Key Features Explained

### Authentication

- Email/password authentication using Firebase Auth
- Google OAuth sign-in
- Protected routes that redirect to login if not authenticated
- User context available throughout the app

### Payments

- Subscription checkout with Stripe
- One-time payment support
- Webhook handling for payment events
- Customer portal for subscription management

### Pages

- **Home** (`/`) - Landing page with features
- **Sign Up** (`/signup`) - User registration
- **Login** (`/login`) - User sign in
- **Dashboard** (`/dashboard`) - Protected user dashboard
- **Pricing** (`/pricing`) - Subscription plans

## Customization

### Styling

This template uses Tailwind CSS. Customize styles in:
- `tailwind.config.ts` - Tailwind configuration
- `app/globals.css` - Global styles
- Component files - Inline Tailwind classes

### Adding Database Features

To add Firestore database:

```typescript
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs } from 'firebase/firestore';

// Add data
await addDoc(collection(db, 'items'), {
  name: 'Item name',
  userId: user.uid,
});

// Get data
const querySnapshot = await getDocs(collection(db, 'items'));
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings
4. Deploy

### Other Platforms

This template can be deployed to any platform that supports Next.js:
- [Netlify](https://www.netlify.com/)
- [AWS Amplify](https://aws.amazon.com/amplify/)
- [Google Cloud](https://cloud.google.com/)

## Environment Variables

Make sure to set all environment variables in your deployment platform:

**Required:**
- All Firebase configuration variables
- Stripe publishable and secret keys
- Stripe webhook secret (for production)

## Security Notes

- Never commit `.env.local` or `.env` files to version control
- Use test mode Stripe keys during development
- Enable Firebase App Check for additional security
- Set up proper Firestore security rules
- Use HTTPS in production
- Validate all inputs on the server side

## Common Issues

### Firebase Auth Error

If you get Firebase authentication errors:
- Verify your Firebase configuration in `.env.local`
- Check that authentication providers are enabled in Firebase Console
- Ensure your domain is authorized in Firebase settings

### Stripe Webhook Errors

If webhooks aren't working:
- Verify the webhook secret in `.env.local`
- Check that the webhook endpoint is accessible
- Review webhook logs in Stripe Dashboard

## License

MIT

## Support

For issues and questions:
- Check the [Next.js documentation](https://nextjs.org/docs)
- Review [Firebase documentation](https://firebase.google.com/docs)
- Consult [Stripe documentation](https://stripe.com/docs)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
