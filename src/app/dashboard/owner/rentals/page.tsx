'use client';

import React, { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import Swal from 'sweetalert2';
import { Layers, User, Calendar, CreditCard, Clock } from 'lucide-react';

interface OwnerRentalRecord {
  _id: string;
  customerName: string;
  customerEmail: string;
  contactNumber: string;
  deliveryAddress: string;
  equipmentName: string;
  rentalDuration: string;
  requiredQuantity: number;
  totalAmount: number;
  paymentStatus: string;
  bookingStatus: string;
  startDate: string;
  endDate: string;
}

export default function MyEquipmentRentalPage() {
  const [rentals, setRentals] = useState<OwnerRentalRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOwnerRentals = async () => {
    try {
      const data = await apiFetch<{ bookings: OwnerRentalRecord[] }>('/api/bookings/owner');
      if (data?.bookings) {
        setRentals(data.bookings);
      }
    } catch (err) {
      console.warn('Failed to load owner rentals:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOwnerRentals();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      await apiFetch(`/api/bookings/status/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ bookingStatus: newStatus }),
      });

      setRentals((prev) =>
        prev.map((r) => (r._id === id ? { ...r, bookingStatus: newStatus } : r))
      );

      Swal.fire({
        icon: 'success',
        title: `Booking marked as ${newStatus}`,
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error: any) {
      Swal.fire({ icon: 'error', title: 'Error', text: error.message });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
          Customer Orders on My Machinery
        </h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          Monitor customer reservations, dispatch schedules, and payment settlements
        </p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-stone-500">
          <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-sm font-semibold">Loading rental orders...</p>
        </div>
      ) : rentals.length === 0 ? (
        <div className="p-12 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold">No active rental orders</h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            When renters book your machinery through Stripe Checkout, their orders will populate here in real time.
          </p>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 text-stone-500 uppercase tracking-wider font-bold">
                <tr>
                  <th className="px-6 py-4">Customer Information</th>
                  <th className="px-6 py-4">Equipment Information</th>
                  <th className="px-6 py-4">Rental Duration</th>
                  <th className="px-6 py-4">Required Quantity</th>
                  <th className="px-6 py-4">Booking Amount</th>
                  <th className="px-6 py-4">Payment Status</th>
                  <th className="px-6 py-4">Booking Status</th>
                  <th className="px-6 py-4 text-right">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {rentals.map((item) => (
                  <tr key={item._id} className="hover:bg-stone-50/50 dark:hover:bg-stone-800/30 transition">
                    {/* Customer Info (Rubric Requirement) */}
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-stone-900 dark:text-stone-100">
                          {item.customerName}
                        </p>
                        <p className="text-[11px] text-stone-500 font-mono">{item.customerEmail}</p>
                        <p className="text-[11px] text-stone-400">{item.contactNumber}</p>
                      </div>
                    </td>

                    {/* Equipment Info (Rubric Requirement) */}
                    <td className="px-6 py-4 font-bold text-stone-900 dark:text-stone-100">
                      <p>{item.equipmentName}</p>
                      <p className="text-[11px] text-stone-400 font-normal truncate max-w-xs">
                        Deliver to: {item.deliveryAddress}
                      </p>
                    </td>

                    {/* Rental Duration (Rubric Requirement) */}
                    <td className="px-6 py-4 text-stone-700 dark:text-stone-300">
                      <p className="font-semibold">{item.rentalDuration}</p>
                      <p className="text-[10px] text-stone-400">
                        {new Date(item.startDate).toLocaleDateString()} - {new Date(item.endDate).toLocaleDateString()}
                      </p>
                    </td>

                    {/* Required Quantity (Rubric Requirement) */}
                    <td className="px-6 py-4 font-bold text-stone-800 dark:text-stone-200">
                      {item.requiredQuantity} unit(s)
                    </td>

                    {/* Booking Amount (Rubric Requirement) */}
                    <td className="px-6 py-4 font-black text-orange-600 text-sm">
                      ৳{item.totalAmount}
                    </td>

                    {/* Payment Status (Rubric Requirement) */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          item.paymentStatus === 'paid'
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {item.paymentStatus}
                      </span>
                    </td>

                    {/* Booking Status (Rubric Requirement) */}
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

                    {/* Owner Status Controls */}
                    <td className="px-6 py-4 text-right">
                      <select
                        value={item.bookingStatus}
                        onChange={(e) => handleUpdateStatus(item._id, e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-orange-600"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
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
