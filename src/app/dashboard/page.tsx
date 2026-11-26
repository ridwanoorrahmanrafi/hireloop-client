'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function DashboardIndexPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/login');
      } else if (user.role === 'admin') {
        router.push('/dashboard/admin');
      } else if (user.role === 'owner') {
        router.push('/dashboard/owner/analytics');
      } else {
        router.push('/dashboard/rentals');
      }
    }
  }, [user, loading, router]);

  return (
    <div className="p-12 text-center text-stone-500">
      <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
      <p className="text-sm font-semibold">Redirecting to role workspace...</p>
    </div>
  );
}
