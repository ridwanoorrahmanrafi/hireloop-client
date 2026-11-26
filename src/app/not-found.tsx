import React from 'react';
import Link from 'next/link';
import { Compass, ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center p-6 bg-[#f8fafc] dark:bg-[#09090b]">
      <div className="max-w-md w-full text-center space-y-5">
        <div className="w-20 h-20 rounded-3xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto shadow-inner">
          <Compass className="w-10 h-10 animate-spin-slow" />
        </div>

        <div>
          <span className="text-5xl font-black text-orange-600 font-mono">404</span>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-2 tracking-tight">
            Page Not Found
          </h2>
          <p className="text-xs text-slate-500 mt-2 max-w-sm mx-auto">
            The page you requested does not exist or has been moved to another location.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 font-bold text-xs hover:bg-orange-600 dark:hover:bg-orange-600 dark:hover:text-white transition shadow-md"
        >
          <span>Return to Homepage</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
