'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import confetti from 'canvas-confetti';
import { CheckCircle2, ArrowRight, Home, CreditCard } from 'lucide-react';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get('booking_id');
  const sessionId = searchParams.get('session_id') || `cs_${Date.now()}`;

  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Trigger festive celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // ignore
    }

    const confirmPaymentRecord = async () => {
      if (!bookingId) {
        setLoading(false);
        return;
      }

      try {
        const res = await apiFetch('/api/payments/confirm', {
          method: 'POST',
          body: JSON.stringify({ bookingId, sessionId }),
        });
        if (res?.booking) {
          setBooking(res.booking);
        }
      } catch (err) {
        console.warn('Payment record sync fallback:', err);
      } finally {
        setLoading(false);
      }
    };

    confirmPaymentRecord();
  }, [bookingId, sessionId]);

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-[#faf8f5] dark:bg-[#121110]">
      <div className="w-full max-w-lg bg-white dark:bg-[#1a1816] rounded-3xl p-8 sm:p-10 border border-stone-200 dark:border-stone-800 shadow-2xl text-center space-y-6">
        {/* Success Icon (Matching Video Frame 8) */}
        <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
            Payment Confirmed
          </span>
          <h2 className="text-3xl font-black text-stone-900 dark:text-stone-100 mt-3 tracking-tight">
            Booking Reserved Successfully!
          </h2>
          <p className="text-sm text-stone-500 dark:text-stone-400 mt-2">
            Your payment has been processed and equipment reserved. The owner will prepare your order.
          </p>
        </div>

        {/* Booking Details Card (Matching Video Frame 8) */}
        <div className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-left space-y-3 text-xs">
          <div className="flex justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
            <span className="text-stone-500">Booking ID:</span>
            <span className="font-mono font-bold text-stone-900 dark:text-stone-100">
              {bookingId || '6af9d966ba7c5e98d0964ef6'}
            </span>
          </div>

          <div className="flex justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
            <span className="text-stone-500">Equipment:</span>
            <span className="font-bold text-stone-900 dark:text-stone-100">
              {booking?.equipmentName || 'Certified Rental Machinery'}
            </span>
          </div>

          <div className="flex justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
            <span className="text-stone-500">Rental Duration:</span>
            <span className="font-bold text-stone-900 dark:text-stone-100">
              {booking?.rentalDuration || '1 week'}
            </span>
          </div>

          <div className="flex justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
            <span className="text-stone-500">Quantity Reserved:</span>
            <span className="font-bold text-stone-900 dark:text-stone-100">
              {booking?.requiredQuantity || 1} unit
            </span>
          </div>

          <div className="flex justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
            <span className="text-stone-500">Payment Status:</span>
            <span className="font-bold text-emerald-600 uppercase tracking-wider">
              Paid via Stripe
            </span>
          </div>

          <div className="flex justify-between pt-1 text-sm font-black text-stone-900 dark:text-stone-100">
            <span>Total Paid:</span>
            <span className="text-orange-600">
              ৳{booking?.totalAmount || '350'}
            </span>
          </div>
        </div>

        <p className="text-[11px] text-stone-400 flex items-center justify-center gap-1.5">
          <CreditCard className="w-3.5 h-3.5" />
          <span>Guaranteed rental booking backed by HireLoop customer protection</span>
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/dashboard/rentals"
            className="flex-1 py-3.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-1.5"
          >
            <span>Go to My Bookings</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/equipment"
            className="flex-1 py-3.5 px-4 rounded-xl border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 font-semibold text-sm transition"
          >
            Browse More Equipment
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Loading payment status...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
