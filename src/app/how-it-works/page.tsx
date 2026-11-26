'use client';

import React from 'react';
import Link from 'next/link';
import { Search, Calendar, CreditCard, Wrench, ShieldCheck, ArrowRight } from 'lucide-react';

export default function HowItWorksPage() {
  const steps = [
    {
      num: '01',
      title: 'Search & Compare Fleet',
      desc: 'Browse hundreds of certified machines across construction, photography, farming, and transport with real-time stock levels, high-res photos, and clear rental pricing.',
      icon: Search,
    },
    {
      num: '02',
      title: 'Configure Booking Dates',
      desc: 'Select your project start and completion dates. Specify delivery coordinates and additional operator requests with instant automated duration calculation.',
      icon: Calendar,
    },
    {
      num: '03',
      title: 'Insured Stripe Checkout',
      desc: 'Confirm the reservation with bank-level encrypted Stripe payment gateway. Funds are held in protected escrow until equipment handoff is verified.',
      icon: CreditCard,
    },
    {
      num: '04',
      title: 'Dispatch & Work Execution',
      desc: 'The verified owner prepares and delivers machinery straight to your jobsite with active calibration logbooks ready for immediate deployment.',
      icon: Wrench,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-100 dark:bg-orange-950/60 px-3 py-1 rounded-full">
          Workflow Architecture
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
          How HireLoop Simplifies Equipment Rental
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          From discovery to on-site delivery, our transparent workflow keeps projects moving without downtime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm relative overflow-hidden flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="text-3xl font-black text-orange-600/30 font-mono">
                  {s.num}
                </span>
                <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">{s.title}</h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-10 rounded-3xl bg-[#2a1b14] text-white text-center space-y-4">
        <h2 className="text-2xl font-black">Ready to deploy machinery for your next project?</h2>
        <p className="text-xs text-stone-300 max-w-md mx-auto">
          Get started today with zero membership fees. Book on demand or list idle assets.
        </p>
        <Link
          href="/equipment"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-orange-600 text-white font-bold text-xs hover:bg-orange-700 transition shadow-lg"
        >
          <span>Browse All Equipment</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
