'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';
import { CalendarCheck, Eye, CreditCard, Clock, AlertCircle } from 'lucide-react';

interface BookingRecord {
  _id: string;
  equipmentId: string;
  equipmentName: string;
  equipmentImage?: string;
  startDate: string;
  endDate: string;
  createdAt: string;
  totalAmount: number;
  paymentStatus: string;
  bookingStatus: string;
  rentalDuration?: string;
}

export default function MyRentalsPage() {
  const [rentals, setRentals] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyRentals = async () => {
      try {
        const data = await apiFetch<{ bookings: BookingRecord[] }>('/api/bookings/my');
        if (data?.bookings) {
          setRentals(data.bookings);
        }
      } catch (err) {
        console.warn('Failed to fetch rentals:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyRentals();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
          My Rental Bookings
        </h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          Review your equipment reservation history, rental timeframes, and Stripe payment status
        </p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-stone-500">
          <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-sm font-semibold">Loading rental bookings...</p>
        </div>
      ) : rentals.length === 0 ? (
        <div className="p-12 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto">
            <CalendarCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold">No active bookings yet</h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            You haven&apos;t reserved any machinery or equipment yet. Explore our marketplace catalog to place your first booking.
          </p>
          <Link
            href="/equipment"
            className="inline-block px-5 py-2.5 rounded-xl bg-orange-600 text-white text-xs font-bold hover:bg-orange-700 transition"
          >
            Browse Equipment
          </Link>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 text-stone-500 uppercase tracking-wider font-bold">
                <tr>
                  <th className="px-6 py-4">Equipment Name</th>
                  <th className="px-6 py-4">Rental Start Date</th>
                  <th className="px-6 py-4">Rental End Date</th>
                  <th className="px-6 py-4">Booking Date</th>
                  <th className="px-6 py-4">Total Amount</th>
                  <th className="px-6 py-4">Payment Status</th>
                  <th className="px-6 py-4">Booking Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {rentals.map((item) => (
                  <tr key={item._id} className="hover:bg-stone-50/50 dark:hover:bg-stone-800/30 transition">
                    <td className="px-6 py-4 font-bold text-stone-900 dark:text-stone-100">
                      <div className="flex items-center gap-3">
                        {item.equipmentImage && (
                          <img
                            src={item.equipmentImage}
                            alt=""
                            className="w-9 h-9 rounded-lg object-cover shrink-0"
                          />
                        )}
                        <span className="line-clamp-1">{item.equipmentName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-stone-600 dark:text-stone-300">
                      {new Date(item.startDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-stone-600 dark:text-stone-300">
                      {new Date(item.endDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-stone-400">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 font-black text-orange-600 text-sm">
                      ৳{item.totalAmount}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          item.paymentStatus === 'paid'
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800/40'
                            : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800/40'
                        }`}
                      >
                        {item.paymentStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          item.bookingStatus === 'completed'
                            ? 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                            : item.bookingStatus === 'confirmed'
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                            : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400'
                        }`}
                      >
                        {item.bookingStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href={`/equipment/${item.equipmentId}`}
                        className="inline-flex items-center gap-1 text-orange-600 font-bold hover:underline"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
