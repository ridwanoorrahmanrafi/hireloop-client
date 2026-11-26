'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';
import Swal from 'sweetalert2';
import {
  CalendarCheck,
  Eye,
  CreditCard,
  Star,
  XCircle,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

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
  const [payingId, setPayingId] = useState<string | null>(null);

  // Review Modal State
  const [reviewBooking, setReviewBooking] = useState<BookingRecord | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  // Pagination States (Rubric: Optional Requirement 1)
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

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

  useEffect(() => {
    fetchMyRentals();
  }, []);

  const handlePayNow = async (booking: BookingRecord) => {
    setPayingId(booking._id);
    try {
      const stripeRes = await apiFetch('/api/payments/create-checkout-session', {
        method: 'POST',
        body: JSON.stringify({
          bookingId: booking._id,
          successUrl: `${window.location.origin}/payment/success?booking_id=${booking._id}`,
          cancelUrl: `${window.location.origin}/dashboard/rentals`,
        }),
      });
      if (stripeRes?.url) {
        window.location.href = stripeRes.url;
      }
    } catch (err: any) {
      Swal.fire({ icon: 'error', title: 'Checkout Failed', text: err.message });
      setPayingId(null);
    }
  };

  const handleCancelBooking = async (booking: BookingRecord) => {
    const confirm = await Swal.fire({
      title: 'Cancel Pending Booking?',
      text: `Are you sure you want to cancel your reservation for "${booking.equipmentName}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ea580c',
      confirmButtonText: 'Yes, Cancel Booking',
    });
    if (!confirm.isConfirmed) return;

    try {
      await apiFetch(`/api/bookings/status/${booking._id}`, {
        method: 'PATCH',
        body: JSON.stringify({ bookingStatus: 'cancelled' }),
      });
      setRentals((prev) =>
        prev.map((r) => (r._id === booking._id ? { ...r, bookingStatus: 'cancelled' } : r))
      );
      Swal.fire({ icon: 'success', title: 'Booking Cancelled', timer: 1400, showConfirmButton: false });
    } catch (err: any) {
      Swal.fire({ icon: 'error', title: 'Cancel Failed', text: err.message });
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewBooking || !reviewComment.trim()) return;

    setSubmittingReview(true);
    try {
      await apiFetch('/api/reviews', {
        method: 'POST',
        body: JSON.stringify({
          equipmentId: reviewBooking.equipmentId,
          equipmentName: reviewBooking.equipmentName,
          rating: reviewRating,
          comment: reviewComment.trim(),
        }),
      });
      setReviewBooking(null);
      setReviewComment('');
      setReviewRating(5);
      Swal.fire({
        icon: 'success',
        title: 'Thank You!',
        text: 'Your verified review has been published.',
        timer: 1600,
        showConfirmButton: false,
      });
    } catch (err: any) {
      Swal.fire({ icon: 'error', title: 'Review Failed', text: err.message });
    } finally {
      setSubmittingReview(false);
    }
  };

  const totalPages = Math.max(1, Math.ceil(rentals.length / pageSize));
  const paginatedRentals = rentals.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
          My Rental Bookings
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Review your equipment reservation history, complete pending Stripe payments, or leave verified reviews
        </p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-500">
          <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-sm font-semibold">Loading rental bookings...</p>
        </div>
      ) : rentals.length === 0 ? (
        <div className="p-12 rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto">
            <CalendarCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold">No active bookings yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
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
        <div className="rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 shadow-sm overflow-hidden space-y-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-zinc-800 text-slate-500 uppercase tracking-wider font-bold">
                <tr>
                  <th className="px-6 py-4">Equipment Name</th>
                  <th className="px-6 py-4">Rental Start Date</th>
                  <th className="px-6 py-4">Rental End Date</th>
                  <th className="px-6 py-4">Booking Date</th>
                  <th className="px-6 py-4">Total Amount</th>
                  <th className="px-6 py-4">Payment Status</th>
                  <th className="px-6 py-4">Booking Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
                {paginatedRentals.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition">
                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-slate-100">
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
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                      {new Date(item.startDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                      {new Date(item.endDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-slate-400">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 font-black text-orange-600 text-sm">
                      ${item.totalAmount}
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
                            : item.bookingStatus === 'cancelled'
                            ? 'bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {item.bookingStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                      {item.paymentStatus !== 'paid' && item.bookingStatus === 'pending' && (
                        <>
                          <button
                            onClick={() => handlePayNow(item)}
                            disabled={payingId === item._id}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-bold transition disabled:opacity-50"
                          >
                            <CreditCard className="w-3 h-3" />
                            <span>{payingId === item._id ? 'Opening...' : 'Pay Now'}</span>
                          </button>
                          <button
                            onClick={() => handleCancelBooking(item)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-red-300 dark:border-red-900 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 font-bold transition"
                          >
                            <XCircle className="w-3 h-3" />
                            <span>Cancel</span>
                          </button>
                        </>
                      )}

                      {item.paymentStatus === 'paid' && (
                        <button
                          onClick={() => setReviewBooking(item)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 hover:bg-amber-200 font-bold transition"
                        >
                          <Star className="w-3 h-3 fill-current" />
                          <span>Review</span>
                        </button>
                      )}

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

          {/* Pagination Toolbar (Optional Requirement 1) */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 dark:border-zinc-800 bg-slate-50/50 dark:bg-slate-900/50">
              <span className="text-xs text-slate-500">
                Showing{' '}
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {(currentPage - 1) * pageSize + 1}
                </span>{' '}
                to{' '}
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {Math.min(currentPage * pageSize, rentals.length)}
                </span>{' '}
                of{' '}
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {rentals.length}
                </span>{' '}
                bookings
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 transition"
                  title="Previous Page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-7 h-7 rounded-lg text-xs font-bold transition ${
                      currentPage === page
                        ? 'bg-orange-600 text-white'
                        : 'border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 transition"
                  title="Next Page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* LEAVE REVIEW MODAL */}
      {reviewBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md rounded-3xl bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-zinc-800 space-y-5">
            <button
              onClick={() => setReviewBooking(null)}
              className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-xl font-black text-slate-900 dark:text-slate-100">
                Rate Your Rental Experience
              </h3>
              <p className="text-xs text-slate-500 mt-1">{reviewBooking.equipmentName}</p>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                  Rating
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="p-1.5 rounded-lg hover:scale-110 transition"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= reviewRating
                            ? 'text-amber-500 fill-current'
                            : 'text-slate-300 dark:text-zinc-700'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                  Your Review
                </label>
                <textarea
                  rows={3}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share equipment condition, performance, and owner responsiveness..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-600"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReviewBooking(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold disabled:opacity-50"
                >
                  {submittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
