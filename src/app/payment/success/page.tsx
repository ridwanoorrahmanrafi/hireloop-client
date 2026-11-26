'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import confetti from 'canvas-confetti';
import { CheckCircle2, ArrowRight, CreditCard, AlertCircle } from 'lucide-react';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get('booking_id');
  const sessionId = searchParams.get('session_id');

  const [booking, setBooking] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const confirmPaymentRecord = async () => {
      if (!bookingId) {
        setErrorMsg('No booking reference found in URL.');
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
          try {
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 },
            });
          } catch (e) {
            // ignore
          }
        }
      } catch (err: any) {
        setErrorMsg(err?.message || 'Could not verify Stripe payment session.');
      } finally {
        setLoading(false);
      }
    };

    confirmPaymentRecord();
  }, [bookingId, sessionId]);

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-[#f8fafc] dark:bg-[#09090b]">
      <div className="w-full max-w-lg bg-white dark:bg-[#121215] rounded-3xl p-8 sm:p-10 border border-slate-200 dark:border-zinc-800 shadow-2xl text-center space-y-6">
        {loading ? (
          <div className="py-10 space-y-4">
            <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">
              Verifying Stripe Payment...
            </h2>
            <p className="text-xs text-slate-500">Confirming transaction directly with Stripe Checkout.</p>
          </div>
        ) : errorMsg ? (
          <>
            <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-10 h-10" />
            </div>
            <div>
              <span className="text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
                Verification Notice
              </span>
              <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-3 tracking-tight">
                Payment Not Verified Yet
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                {errorMsg}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/dashboard/rentals"
                className="flex-1 py-3.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-1.5"
              >
                <span>Retry in My Bookings</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/equipment"
                className="flex-1 py-3.5 px-4 rounded-xl border border-slate-300 dark:border-zinc-700 text-slate-800 dark:text-slate-200 font-semibold text-sm transition"
              >
                Back to Catalog
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                Payment Confirmed
              </span>
              <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100 mt-3 tracking-tight">
                Booking Reserved Successfully!
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Your payment has been verified via Stripe Checkout and equipment reserved.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-zinc-800 text-left space-y-3 text-xs">
              <div className="flex justify-between border-b border-slate-200 dark:border-zinc-800 pb-2">
                <span className="text-slate-500">Booking ID:</span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {booking?._id || bookingId}
                </span>
              </div>

              {booking?.transactionId && (
                <div className="flex justify-between border-b border-slate-200 dark:border-zinc-800 pb-2">
                  <span className="text-slate-500">Stripe Transaction:</span>
                  <span className="font-mono font-semibold text-slate-700 dark:text-slate-300 truncate max-w-[200px]">
                    {booking.transactionId}
                  </span>
                </div>
              )}

              <div className="flex justify-between border-b border-slate-200 dark:border-zinc-800 pb-2">
                <span className="text-slate-500">Equipment:</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {booking?.equipmentName || 'Rental Equipment'}
                </span>
              </div>

              <div className="flex justify-between border-b border-slate-200 dark:border-zinc-800 pb-2">
                <span className="text-slate-500">Rental Duration:</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {booking?.rentalDuration || 'Confirmed Term'}
                </span>
              </div>

              <div className="flex justify-between border-b border-slate-200 dark:border-zinc-800 pb-2">
                <span className="text-slate-500">Quantity Reserved:</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {booking?.requiredQuantity || 1} unit(s)
                </span>
              </div>

              <div className="flex justify-between border-b border-slate-200 dark:border-zinc-800 pb-2">
                <span className="text-slate-500">Payment Status:</span>
                <span className="font-bold text-emerald-600 uppercase tracking-wider">
                  Paid via Stripe
                </span>
              </div>

              <div className="flex justify-between pt-1 text-sm font-black text-slate-900 dark:text-slate-100">
                <span>Total Paid:</span>
                <span className="text-orange-600">
                  ${booking?.totalAmount ?? 0}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5" />
              <span>Guaranteed rental booking backed by Stripe & HireLoop protection</span>
            </p>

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
                className="flex-1 py-3.5 px-4 rounded-xl border border-slate-300 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm transition"
              >
                Browse More Equipment
              </Link>
            </div>
          </>
        )}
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
