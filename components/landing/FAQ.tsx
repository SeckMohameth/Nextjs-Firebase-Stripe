/**
 * FAQ Section Component
 *
 * Frequently Asked Questions section with collapsible answers
 * Features:
 * - Accordion-style interactive questions
 * - Smooth transitions
 * - Easy to add/remove questions
 */

'use client';

import { useState } from 'react';

export default function FAQ() {
  // Track which FAQ item is open (index)
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Define your FAQ items here - customize with your own Q&A!
  const faqs = [
    {
      question: 'What is included in this template?',
      answer: 'This template includes Next.js 14 with App Router, Firebase Authentication (email/password and Google sign-in), Stripe payment integration, Tailwind CSS for styling, TypeScript for type safety, and a complete landing page with all essential sections.',
    },
    {
      question: 'Do I need to know how to code to use this?',
      answer: 'Basic knowledge of React and Next.js is recommended. However, the code is well-documented with comments explaining each section. If you can follow instructions and customize variables, you can get started even as a beginner.',
    },
    {
      question: 'Can I customize the design?',
      answer: 'Absolutely! The entire template is built with Tailwind CSS, making it easy to customize colors, spacing, and layouts. You can modify the tailwind.config.ts file to match your brand, and all components are designed to be easily customizable.',
    },
    {
      question: 'How does the payment system work?',
      answer: 'The template integrates Stripe for payment processing. It includes both subscription-based payments (for recurring billing) and one-time payments. Webhooks are set up to handle payment events, and you can easily customize the pricing plans.',
    },
    {
      question: 'Is this template production-ready?',
      answer: 'Yes! The template includes all necessary configurations for production deployment, including environment variables, error handling, security best practices, and is optimized for deployment on Vercel, Netlify, or any platform that supports Next.js.',
    },
    {
      question: 'What kind of authentication is supported?',
      answer: 'Firebase Authentication is integrated with support for email/password sign-in and Google OAuth. You can easily add more providers like GitHub, Facebook, or Twitter by following Firebase documentation.',
    },
    {
      question: 'Do you provide support?',
      answer: 'The template includes comprehensive documentation and code comments to help you get started. For additional support, you can refer to the Next.js, Firebase, and Stripe documentation, or reach out through our support channels.',
    },
    {
      question: 'Can I use this for commercial projects?',
      answer: 'Yes, you can use this template for any commercial or personal projects. Once you purchase or download it, you have full rights to modify and use it as needed for your SaaS products.',
    },
  ];

  // Toggle FAQ item open/closed
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">
            FAQ
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900">
            Frequently Asked Questions
          </p>
          <p className="mt-4 text-xl text-gray-600">
            Got questions? We've got answers.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden hover:border-indigo-500 transition-colors"
            >
              {/* Question Button */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 text-lg">
                  {faq.question}
                </span>
                {/* Expand/Collapse Icon */}
                <svg
                  className={`w-6 h-6 text-indigo-600 transform transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Answer (collapsible) */}
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <a
            href="mailto:support@example.com"
            className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Contact our support team
            <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
