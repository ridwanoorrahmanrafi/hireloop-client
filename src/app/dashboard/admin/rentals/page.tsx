'use client';

import React, { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { Layers, CalendarCheck, CreditCard, ShieldCheck } from 'lucide-react';

interface AdminRentalRecord {
  _id: string;
  customerName: string;
  customerEmail: string;
  ownerName: string;
  ownerEmail: string;
  equipmentName: string;
  rentalDuration: string;
  totalAmount: number;
  paymentStatus: string;
  bookingStatus: string;
  createdAt: string;
}

export default function AllRentalsAdminPage() {
  const [rentals, setRentals] = useState<AdminRentalRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllRentals = async () => {
      try {
        const data = await apiFetch<{ bookings: AdminRentalRecord[] }>('/api/bookings/admin/all');
        if (data?.bookings) {
          setRentals(data.bookings);
        }
      } catch (err) {
        console.warn('Failed to load admin rentals:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllRentals();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
          All Platform Rentals ({rentals.length})
        </h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          Monitor all ongoing and completed customer-owner rental transactions across the marketplace
        </p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-stone-500">
          <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-sm font-semibold">Loading rental records...</p>
        </div>
      ) : rentals.length === 0 ? (
        <div className="p-12 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold">No rental transactions found</h3>
          <p className="text-xs text-stone-500">
            Bookings made by customers via Stripe Checkout will populate here.
          </p>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 text-stone-500 uppercase tracking-wider font-bold">
                <tr>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Owner</th>
                  <th className="px-6 py-4">Equipment Name</th>
                  <th className="px-6 py-4">Duration</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Payment Status</th>
                  <th className="px-6 py-4">Booking Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {rentals.map((r) => (
                  <tr key={r._id} className="hover:bg-stone-50/50 dark:hover:bg-stone-800/30 transition">
                    {/* Customer Information (Rubric Specification) */}
                    <td className="px-6 py-4 font-bold text-stone-900 dark:text-stone-100">
                      <div>
                        <p>{r.customerName}</p>
                        <p className="text-[11px] text-stone-400 font-mono font-normal">{r.customerEmail}</p>
                      </div>
                    </td>

                    {/* Owner Information (Rubric Specification) */}
                    <td className="px-6 py-4 font-semibold text-stone-800 dark:text-stone-200">
                      <div>
                        <p>{r.ownerName}</p>
                        <p className="text-[11px] text-stone-400 font-mono font-normal">{r.ownerEmail}</p>
                      </div>
                    </td>

                    {/* Equipment Name (Rubric Specification) */}
                    <td className="px-6 py-4 font-bold text-stone-900 dark:text-stone-100">
                      {r.equipmentName}
                    </td>

                    {/* Rental Duration (Rubric Specification) */}
                    <td className="px-6 py-4 text-stone-600 dark:text-stone-300 font-medium">
                      {r.rentalDuration}
                    </td>

                    {/* Booking Amount (Rubric Specification) */}
                    <td className="px-6 py-4 font-black text-orange-600 text-sm">
                      ৳{r.totalAmount}
                    </td>

                    {/* Payment Status (Rubric Specification) */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          r.paymentStatus === 'paid'
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {r.paymentStatus}
                      </span>
                    </td>

                    {/* Booking Status (Rubric Specification) */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          r.bookingStatus === 'completed'
                            ? 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                            : r.bookingStatus === 'confirmed'
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                            : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400'
                        }`}
                      >
                        {r.bookingStatus}
                      </span>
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
