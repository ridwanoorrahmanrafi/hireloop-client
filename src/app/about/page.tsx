'use client';

import React from 'react';
import Link from 'next/link';
import { Wrench, ShieldCheck, Users, Globe, ArrowRight, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-100 dark:bg-orange-950/60 px-3 py-1 rounded-full">
          About HireLoop
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
          Democratizing Access to Industrial Equipment & Heavy Machinery
        </h1>
        <p className="text-base text-stone-600 dark:text-stone-300 leading-relaxed">
          Founded to eliminate costly machinery idle time, HireLoop bridges heavy equipment owners directly with licensed builders, film crews, agricultural producers, and logistical teams through an insured, transparent marketplace.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
            Full Maintenance Audits
          </h3>
          <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
            Every piece of machinery listed on our platform passes mechanical inspection, fluid verification, and serial authenticity checks prior to customer handover.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
            Insured Stripe Escrow
          </h3>
          <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
            Payments are securely escrowed through Stripe until equipment is delivered and confirmed on site by the renter, shielding both parties from payment friction.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
            Verified Contractor Community
          </h3>
          <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
            Thousands of construction teams, cinema cinematographers, and farm managers trust our reliable fleet to deliver their project commitments on schedule.
          </p>
        </div>
      </div>
    </div>
  );
}
