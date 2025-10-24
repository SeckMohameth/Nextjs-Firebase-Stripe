/**
 * Testimonials Section Component
 *
 * Displays customer testimonials to build trust and social proof
 * Features:
 * - Grid layout with customer photos and quotes
 * - Company/role information
 * - Star ratings
 * - Fully customizable testimonials array
 */

export default function Testimonials() {
  // Define your testimonials here - customize with real customer feedback!
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO at TechStart',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', // Replace with real image
      content: 'This template saved us weeks of development time. We went from idea to production in just 3 days!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Product Manager at InnovateCo',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael', // Replace with real image
      content: 'The authentication and payment integration work flawlessly. Exactly what we needed for our SaaS.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder of DesignHub',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily', // Replace with real image
      content: 'Clean code, excellent documentation, and beautiful UI. This is the best Next.js template I\'ve used.',
      rating: 5,
    },
    {
      name: 'David Park',
      role: 'CTO at DataFlow',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David', // Replace with real image
      content: 'The TypeScript setup and Firebase integration are top-notch. Highly recommend for any SaaS project.',
      rating: 5,
    },
    {
      name: 'Lisa Anderson',
      role: 'Developer at CloudSync',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa', // Replace with real image
      content: 'Love how easy it is to customize. The Tailwind setup makes styling a breeze.',
      rating: 5,
    },
    {
      name: 'James Wilson',
      role: 'Entrepreneur',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James', // Replace with real image
      content: 'As a non-technical founder, this template helped me launch my MVP without hiring a full team.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">
            Testimonials
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900">
            Loved by developers worldwide
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            See what our customers have to say about their experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              {/* Star Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-5 w-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial Content */}
              <p className="text-gray-600 mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Author Info */}
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full mr-4"
                />
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
