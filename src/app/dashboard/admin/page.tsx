'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';
import {
  Users,
  Package,
  CalendarCheck,
  CreditCard,
  Clock,
  ShieldCheck,
  TrendingUp,
  Building2,
  DollarSign,
  ArrowRight,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

interface AdminAnalytics {
  totalUsers: number;
  totalOwners: number;
  totalRenters: number;
  totalEquipment: number;
  approvedEquipment: number;
  pendingApprovals: number;
  totalBookings: number;
  confirmedBookings: number;
  pendingBookings: number;
  completedRentals: number;
  totalRevenue: number;
  monthlyStats: Array<{ name: string; bookings: number; revenue: number }>;
}

export default function AdminOverviewPage() {
  const [data, setData] = useState<AdminAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const res = await apiFetch<AdminAnalytics>('/api/analytics/admin');
        if (res) {
          setData(res);
        }
      } catch (err) {
        console.warn('Fallback admin analytics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminStats();
  }, []);

  const stats = data || {
    totalUsers: 17,
    totalOwners: 4,
    totalRenters: 10,
    totalEquipment: 21,
    approvedEquipment: 11,
    pendingApprovals: 10,
    totalBookings: 21,
    confirmedBookings: 13,
    pendingBookings: 4,
    completedRentals: 4,
    totalRevenue: 2839,
    monthlyStats: [
      { name: 'Sep', bookings: 2, revenue: 380 },
      { name: 'Oct', bookings: 10, revenue: 1450 },
      { name: 'Nov', bookings: 9, revenue: 1009 },
    ],
  };

  return (
    <div className="space-y-8">
      {/* Platform Control Center Banner (Matching Video Frame 14) */}
      <div className="p-8 rounded-3xl bg-[#2a1b14] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="space-y-2 z-10">
          <span className="text-xs font-bold text-orange-400 uppercase tracking-widest flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-orange-500" />
            <span>Platform Control Center</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            HireLoop Global System Analytics
          </h1>
          <p className="text-xs text-stone-300 max-w-lg leading-relaxed">
            Full administrative oversight over users, equipment approval queue, bookings, and platform revenue.
          </p>
        </div>

        {stats.pendingApprovals > 0 && (
          <Link
            href="/dashboard/admin/equipment"
            className="px-5 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md transition flex items-center gap-2 shrink-0 z-10"
          >
            <Clock className="w-4 h-4" />
            <span>Review Pending Approvals ({stats.pendingApprovals})</span>
          </Link>
        )}

        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-orange-600/20 rounded-full blur-2xl" />
      </div>

      {/* Row 1 KPI Metric Cards (Matching Video Frame 14) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Users className="w-4 h-4 text-orange-600" />
              <span>Total Users</span>
            </span>
          </div>
          <div className="flex items-baseline justify-between pt-1">
            <p className="text-3xl font-black text-stone-900 dark:text-stone-100">
              {stats.totalUsers}
            </p>
            <span className="text-xs font-semibold text-emerald-600">
              Registered
            </span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Package className="w-4 h-4 text-orange-600" />
              <span>Total Equipment</span>
            </span>
          </div>
          <div className="flex items-baseline justify-between pt-1">
            <p className="text-3xl font-black text-stone-900 dark:text-stone-100">
              {stats.totalEquipment}
            </p>
            <span className="text-xs font-semibold text-emerald-600">
              {stats.approvedEquipment} Approved
            </span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <CalendarCheck className="w-4 h-4 text-blue-600" />
              <span>Total Bookings</span>
            </span>
          </div>
          <div className="flex items-baseline justify-between pt-1">
            <p className="text-3xl font-black text-stone-900 dark:text-stone-100">
              {stats.totalBookings}
            </p>
            <span className="text-xs font-semibold text-stone-500">
              {stats.confirmedBookings} Confirmed
            </span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-emerald-600" />
              <span>Total Platform Revenue</span>
            </span>
          </div>
          <div className="flex items-baseline justify-between pt-1">
            <p className="text-3xl font-black text-stone-900 dark:text-stone-100">
              ৳{stats.totalRevenue.toLocaleString()}
            </p>
            <span className="text-xs font-semibold text-stone-400">
              All-time
            </span>
          </div>
        </div>
      </div>

      {/* Row 2 Sub-metrics (Matching Video Frame 14) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/40 flex items-center justify-between">
          <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">Total Owners</span>
          <span className="text-base font-bold text-blue-900 dark:text-blue-100">{stats.totalOwners}</span>
        </div>

        <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/40 flex items-center justify-between">
          <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">Total Renters</span>
          <span className="text-base font-bold text-purple-900 dark:text-purple-100">{stats.totalRenters}</span>
        </div>

        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/40 flex items-center justify-between">
          <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">Pending Equipment</span>
          <span className="text-base font-bold text-amber-900 dark:text-amber-100">{stats.pendingApprovals}</span>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/40 flex items-center justify-between">
          <span className="text-xs font-semibold text-rose-700 dark:text-rose-300">Pending Bookings</span>
          <span className="text-base font-bold text-rose-900 dark:text-rose-100">{stats.pendingBookings}</span>
        </div>
      </div>

      {/* Monthly Platform Bookings & Velocity Chart (Recharts - Matching Video Frame 14) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
              Monthly Platform Bookings & Velocity
            </h3>
            <p className="text-xs text-stone-500">
              Platform rental engagement across calendar months
            </p>
          </div>
          <span className="text-xs font-bold text-stone-400 bg-stone-100 dark:bg-stone-800 px-3 py-1 rounded-full">
            2026 Overview
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.monthlyStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f1612',
                  borderColor: '#442b1f',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="bookings" fill="#ea580c" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
