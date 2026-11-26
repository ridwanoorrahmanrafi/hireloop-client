'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center p-6 bg-[#faf8f5] dark:bg-[#121110]">
      <div className="max-w-md w-full bg-white dark:bg-[#1a1816] rounded-3xl p-8 border border-stone-200 dark:border-stone-800 shadow-xl text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div>
          <h2 className="text-2xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
            Unexpected System Error
          </h2>
          <p className="text-xs text-stone-500 mt-2 leading-relaxed">
            {error?.message || 'We encountered an unexpected operational exception while processing this route.'}
          </p>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="flex-1 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="flex-1 py-3 rounded-xl border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 font-semibold text-xs hover:bg-stone-100 dark:hover:bg-stone-800 transition flex items-center justify-center gap-1.5"
          >
            <Home className="w-4 h-4" />
            <span>Go Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
