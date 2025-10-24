/**
 * Call-to-Action (CTA) Section Component
 *
 * Final push to convert visitors before the footer
 * Features:
 * - Compelling headline and subtext
 * - Primary action button
 * - Gradient background for visual appeal
 */

import Link from 'next/link';

export default function CTA() {
  return (
    <section className="relative py-20 bg-gradient-to-r from-indigo-600 to-purple-600 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6">
          Ready to launch your SaaS?
        </h2>

        {/* Subtext */}
        <p className="text-xl sm:text-2xl text-indigo-100 mb-10 max-w-3xl mx-auto">
          Join thousands of developers who've already shipped their products using our template.
          Start building today.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-base font-medium rounded-lg text-indigo-600 bg-white hover:bg-gray-100 transform hover:scale-105 transition-all shadow-xl w-full sm:w-auto"
          >
            Get Started Now
            <svg
              className="ml-2 -mr-1 w-5 h-5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
          <Link
            href="#pricing"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-base font-medium rounded-lg text-white hover:bg-white hover:text-indigo-600 transition-all w-full sm:w-auto"
          >
            View Pricing
          </Link>
        </div>

        {/* Trust Badge */}
        <p className="mt-8 text-indigo-100 text-sm">
          No credit card required • Cancel anytime • Free 14-day trial
        </p>
      </div>
    </section>
  );
}
