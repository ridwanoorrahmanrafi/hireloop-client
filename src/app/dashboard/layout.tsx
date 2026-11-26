'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  LayoutDashboard,
  CalendarCheck,
  Heart,
  User,
  PlusCircle,
  Package,
  Layers,
  Users,
  ShieldCheck,
  TrendingUp,
  CheckCircle,
  LogOut,
  Menu,
  X,
  Wrench,
} from 'lucide-react';

function DashboardLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Authentication guard: prevent redirect while loading session
  useEffect(() => {
    if (!loading && !user) {
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [user, loading, router, pathname]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf8f5] dark:bg-[#121110]">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-semibold text-stone-500">Restoring verified session...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const role = user.role || 'customer';

  // Navigation items customized by Role
  const customerNav = [
    { label: 'My Rentals', href: '/dashboard/rentals', icon: CalendarCheck },
    { label: 'Favorites', href: '/dashboard/favorites', icon: Heart },
    { label: 'My Profile', href: '/dashboard/profile', icon: User },
  ];

  const ownerNav = [
    { label: 'Overview', href: '/dashboard/owner/analytics', icon: TrendingUp },
    { label: 'Add Equipment', href: '/dashboard/owner/add', icon: PlusCircle },
    { label: 'My Equipment', href: '/dashboard/owner/equipment', icon: Package },
    { label: 'My Rentals', href: '/dashboard/owner/rentals', icon: Layers },
    { label: 'My Profile', href: '/dashboard/profile', icon: User },
  ];

  const adminNav = [
    { label: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
    { label: 'All Users', href: '/dashboard/admin/users', icon: Users },
    { label: 'All Equipment', href: '/dashboard/admin/equipment', icon: Package },
    { label: 'All Rentals', href: '/dashboard/admin/rentals', icon: Layers },
    { label: 'My Profile', href: '/dashboard/profile', icon: User },
  ];

  const activeNavList =
    role === 'admin' ? adminNav : role === 'owner' ? ownerNav : customerNav;

  return (
    <div className="min-h-[calc(100vh-80px)] flex bg-[#faf8f5] dark:bg-[#121110] text-stone-900 dark:text-stone-100">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden backdrop-blur-sm"
        />
      )}

      {/* Sidebar Navigation (Matching Video Frame 10 & 11) */}
      <aside
        className={`fixed lg:sticky top-20 z-40 h-[calc(100vh-80px)] w-64 bg-[#211612] text-stone-200 p-6 flex flex-col justify-between shrink-0 transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="space-y-6">
          {/* User Profile Card in Sidebar */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <img
              src={
                user.image ||
                'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
              }
              alt={user.name}
              className="w-11 h-11 rounded-full object-cover border-2 border-orange-500/60"
            />
            <div className="overflow-hidden">
              <h4 className="text-sm font-bold text-white truncate">{user.name}</h4>
              <span className="inline-block text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-600/30 text-orange-400 border border-orange-500/30">
                {user.role}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {activeNavList.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? 'bg-orange-600 text-white font-bold shadow-md shadow-orange-950/20'
                      : 'text-stone-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="pt-4 border-t border-white/10 space-y-2">
          <Link
            href="/equipment"
            className="flex items-center gap-2 text-xs text-stone-400 hover:text-orange-400 transition px-2 py-1.5"
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>Browse Public Catalog</span>
          </Link>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 text-xs text-red-400 hover:text-red-300 transition px-2 py-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area (Full-Width Responsive Dashboard) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header Toggle */}
        <div className="lg:hidden p-4 bg-white dark:bg-[#1a1816] border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex items-center gap-2 text-sm font-bold text-orange-600"
          >
            <Menu className="w-5 h-5" />
            <span>Open Dashboard Menu</span>
          </button>
          <span className="text-xs uppercase font-bold text-stone-400">
            {user.role} console
          </span>
        </div>

        <div className="p-4 sm:p-6 lg:p-10 flex-1 overflow-x-hidden">{children}</div>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#faf8f5] dark:bg-[#121110]">
          <div className="text-center space-y-3">
            <div className="w-10 h-10 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm font-semibold text-stone-500">Loading workspace...</p>
          </div>
        </div>
      }
    >
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  );
}
