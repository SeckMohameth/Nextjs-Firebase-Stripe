/**
 * Landing Page
 *
 * Main homepage for the SaaS template
 * This page combines all landing page components to create
 * a complete, conversion-optimized landing page.
 *
 * Sections:
 * - Navbar: Navigation with auth buttons
 * - Hero: Main banner with headline and CTA
 * - Features: Key product features
 * - Pricing: Pricing tiers
 * - Testimonials: Customer reviews
 * - FAQ: Frequently asked questions
 * - CTA: Final call-to-action
 * - Footer: Links and information
 */

import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import Features from '@/components/landing/Features';
import PricingSection from '@/components/landing/PricingSection';
import Testimonials from '@/components/landing/Testimonials';
import FAQ from '@/components/landing/FAQ';
import CTA from '@/components/landing/CTA';
import Footer from '@/components/landing/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation Bar */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero Section - First impression with main value proposition */}
        <Hero />

        {/* Features Section - Showcase what makes your product special */}
        <Features />

        {/* Pricing Section - Show pricing tiers and encourage sign-ups */}
        <PricingSection />

        {/* Testimonials Section - Build trust with social proof */}
        <Testimonials />

        {/* FAQ Section - Answer common questions and reduce friction */}
        <FAQ />

        {/* Final CTA Section - Last chance to convert visitors */}
        <CTA />
      </main>

      {/* Footer - Additional links and information */}
      <Footer />
    </div>
  );
}
