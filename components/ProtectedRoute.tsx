/**
 * Protected Route Component
 *
 * A wrapper component that protects pages from unauthenticated access.
 * Redirects users to the login page if they're not authenticated.
 *
 * Usage:
 * Wrap any page component that requires authentication:
 *
 * @example
 * export default function DashboardPage() {
 *   return (
 *     <ProtectedRoute>
 *       <YourProtectedContent />
 *     </ProtectedRoute>
 *   );
 * }
 *
 * How it works:
 * 1. Shows loading state while checking authentication
 * 2. Redirects to /login if user is not authenticated
 * 3. Renders children if user is authenticated
 */

'use client';

import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  // Get current user and loading state from auth context
  const { user, loading } = useAuth();
  const router = useRouter();

  /**
   * Redirect to login if user is not authenticated
   * Only redirect after loading is complete to avoid false redirects
   */
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  /**
   * Show loading state while determining authentication status
   * This prevents flash of protected content before redirect
   */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  /**
   * Don't render anything if user is not authenticated
   * The useEffect above will handle the redirect
   */
  if (!user) {
    return null;
  }

  // User is authenticated - render the protected content
  return <>{children}</>;
}
