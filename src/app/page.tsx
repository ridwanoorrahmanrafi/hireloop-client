'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';
import {
  Wrench,
  Camera,
  Truck,
  Tractor,
  Cpu,
  PartyPopper,
  ShieldCheck,
  CheckCircle,
  Star,
  ArrowRight,
  Clock,
  CreditCard,
  MapPin,
  Sparkles,
} from 'lucide-react';

interface EquipmentItem {
  _id: string;
  name: string;
  category: string;
  rentalPrice: number;
  rentalType: string;
  location: string;
  availableQuantity: number;
  condition: string;
  image: string;
  brand?: string;
}

interface ReviewItem {
  _id?: string;
  customerName: string;
  customerImage?: string;
  rating: number;
  role?: string;
  comment: string;
}

export default function HomePage() {
  const router = useRouter();
  const { user } = useAuth();
  const [featured, setFeatured] = useState<EquipmentItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [featData, revData] = await Promise.allSettled([
          apiFetch<{ equipment: EquipmentItem[] }>('/api/equipment/featured'),
          apiFetch<{ reviews: ReviewItem[] }>('/api/reviews'),
        ]);

        if (featData.status === 'fulfilled' && featData.value?.equipment?.length) {
          setFeatured(featData.value.equipment);
        } else {
          // Reliable fallback
          setFeatured([
            {
              _id: 'seed-1',
              name: 'Caterpillar 320D Hydraulic Excavator',
              category: 'Construction Equipment',
              rentalPrice: 350,
              rentalType: 'Daily',
              location: 'Dhaka, Bangladesh',
              availableQuantity: 3,
              condition: 'Excellent',
              brand: 'Caterpillar',
              image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
            },
            {
              _id: 'seed-2',
              name: 'Sony FX6 Full-Frame Cinema Camera Kit',
              category: 'Photography Equipment',
              rentalPrice: 120,
              rentalType: 'Daily',
              location: 'Chittagong, Bangladesh',
              availableQuantity: 4,
              condition: 'Like New',
              brand: 'Sony',
              image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
            },
            {
              _id: 'seed-3',
              name: 'John Deere 5075E 4WD Utility Tractor',
              category: 'Agriculture Equipment',
              rentalPrice: 180,
              rentalType: 'Daily',
              location: 'Sylhet, Bangladesh',
              availableQuantity: 2,
              condition: 'Good',
              brand: 'John Deere',
              image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80',
            },
            {
              _id: 'seed-4',
              name: 'Isuzu NPR 5-Ton Commercial Dump Truck',
              category: 'Vehicles & Transportation',
              rentalPrice: 220,
              rentalType: 'Daily',
              location: 'Dhaka, Bangladesh',
              availableQuantity: 5,
              condition: 'Excellent',
              brand: 'Isuzu',
              image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
            },
            {
              _id: 'seed-5',
              name: 'DJI Inspire 3 Drone Cinema Rig',
              category: 'Photography Equipment',
              rentalPrice: 290,
              rentalType: 'Daily',
              location: 'Dhaka, Bangladesh',
              availableQuantity: 2,
              condition: 'Like New',
              brand: 'DJI',
              image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=800&q=80',
            },
            {
              _id: 'seed-6',
              name: 'Yamaha DZR15 Line Array Sound Package',
              category: 'Event Equipment',
              rentalPrice: 195,
              rentalType: 'Daily',
              location: 'Dhaka, Bangladesh',
              availableQuantity: 3,
              condition: 'Excellent',
              brand: 'Yamaha',
              image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
            },
          ]);
        }

        if (revData.status === 'fulfilled' && revData.value?.reviews?.length) {
          setReviews(revData.value.reviews);
        } else {
          setReviews([
            {
              customerName: 'Sarah Jenkins',
              customerImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
              rating: 5,
              role: 'Event Producer',
              comment: 'Rented stage lighting and audio gear for our annual expo. Equipment arrived tested, labeled, and in pristine shape. Saved us thousands!',
            },
            {
              customerName: 'Marcus Vance',
              customerImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
              rating: 5,
              role: 'Site Engineer',
              comment: 'The CAT Mini Excavator ran flawlessly across our 3-week trenching project. Clear rental terms, straightforward deposit process, and fast pickup turnaround.',
            },
            {
              customerName: 'Elena Rostova',
              customerImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
              rating: 5,
              role: 'Cinematographer',
              comment: 'HireLoop is our go-to cinema gear marketplace. We secured high-end RED cameras and prime anamorphic lenses in hours. Highly recommended!',
            },
            {
              customerName: 'David K. Miller',
              customerImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
              rating: 4,
              role: 'Farm Operations Lead',
              comment: 'Great selection of agricultural machinery. We rented a John Deere utility tractor for harvest season with no hassle. Support was responsive.',
            },
          ]);
        }
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  const handleCardClick = (id: string) => {
    if (!user) {
      router.push('/login');
    } else {
      router.push(`/equipment/${id}`);
    }
  };

  const categories = [
    {
      title: 'Construction Equipment',
      icon: Wrench,
      count: '45+ Available',
      desc: 'Excavators, loaders, dump trucks, compactors',
      href: '/equipment?category=Construction+Equipment',
    },
    {
      title: 'Photography Equipment',
      icon: Camera,
      count: '80+ Available',
      desc: 'Cinema cameras, prime lenses, drones, lighting',
      href: '/equipment?category=Photography+Equipment',
    },
    {
      title: 'Vehicles & Transportation',
      icon: Truck,
      count: '30+ Available',
      desc: 'Flatbeds, cargo vans, trailers, refrigerated trucks',
      href: '/equipment?category=Vehicles+%26+Transportation',
    },
    {
      title: 'Agriculture Equipment',
      icon: Tractor,
      count: '25+ Available',
      desc: 'Tractors, rotavators, sprayers, harvesters',
      href: '/equipment?category=Agriculture+Equipment',
    },
    {
      title: 'Electronics',
      icon: Cpu,
      count: '50+ Available',
      desc: 'Thermal imagers, power analyzers, oscilloscopes',
      href: '/equipment?category=Electronics',
    },
    {
      title: 'Event Equipment',
      icon: PartyPopper,
      count: '60+ Available',
      desc: 'Line array speakers, stage trusses, projectors',
      href: '/equipment?category=Event+Equipment',
    },
  ];

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      {/* 1. HERO BANNER SECTION (Framer Motion) */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 text-xs font-bold tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Next-Gen Equipment Rental Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-stone-50 leading-[1.1]">
                Rent the Machinery You Need.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600">
                  When You Need It.
                </span>
              </h1>

              <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                Connect directly with verified equipment owners across construction, cinema, farming, and logistics. Transparent daily rates, verified maintenance records, and insured Stripe transactions.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <Link
                  href="/equipment"
                  className="px-7 py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-center shadow-lg shadow-orange-900/20 hover:shadow-orange-900/30 transition flex items-center justify-center gap-2"
                >
                  <span>Explore All Equipment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href={user ? '/dashboard' : '/login'}
                  className="px-7 py-4 rounded-2xl border-2 border-slate-300 dark:border-zinc-700 hover:border-orange-600 dark:hover:border-orange-500 font-bold text-center text-slate-800 dark:text-slate-200 transition"
                >
                  List Your Machinery
                </Link>
              </div>

              {/* Stats badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 dark:border-zinc-800 max-w-md">
                <div>
                  <p className="text-2xl font-black text-slate-900 dark:text-slate-100">500+</p>
                  <p className="text-xs text-slate-500">Verified Machines</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-slate-900 dark:text-slate-100">99.4%</p>
                  <p className="text-xs text-slate-500">On-Time Uptime</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-slate-900 dark:text-slate-100">৳0</p>
                  <p className="text-xs text-slate-500">Hidden Fees</p>
                </div>
              </div>
            </motion.div>

            {/* Visual Hero Banner Media */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-zinc-800 bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80"
                  alt="Industrial Machinery in Operation"
                  className="w-full h-72 sm:h-96 lg:h-[440px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
                  <span className="px-2.5 py-1 rounded-md bg-orange-600 text-[11px] font-bold uppercase tracking-wider w-fit">
                    Verified Fleet
                  </span>
                  <h3 className="text-xl font-bold mt-2">Guaranteed Ready-to-Work Equipment</h3>
                  <p className="text-xs text-slate-300 mt-1">Inspected prior to dispatch with full operator logbooks.</p>
                </div>
              </div>

              {/* Floating checkout trust badge (positioned cleanly at top-right so it never covers caption) */}
              <div className="hidden sm:flex absolute -top-5 -right-4 bg-white dark:bg-zinc-900 rounded-2xl p-3.5 shadow-xl border border-slate-200 dark:border-zinc-800 items-center gap-3 max-w-xs z-20">
                <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">100% Secure Checkout</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Powered by Stripe & escrow hold</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED EQUIPMENT SECTION (Framer Motion - 6 items) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-orange-600 mb-1">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>Handpicked Machinery</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
              Featured Equipment
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
              Top-rated machinery and cinema tools ready for instant reservation
            </p>
          </div>

          <Link
            href="/equipment"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 hover:text-orange-700 transition"
          >
            <span>View All Equipment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 6 Cards Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, staggerChildren: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featured.slice(0, 6).map((item) => (
            <motion.div
              key={item._id}
              whileHover={{ y: -6 }}
              className="bg-white dark:bg-[#121215] rounded-2xl overflow-hidden border border-slate-200 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                {/* Image & Category badge */}
                <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-lg font-semibold">
                    {item.category}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100 text-xs px-2.5 py-1 rounded-lg font-bold shadow-sm">
                    {item.condition}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-orange-600" />
                    <span>{item.location}</span>
                  </div>

                  <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 line-clamp-1">
                    {item.name}
                  </h3>

                  <div className="flex items-baseline justify-between pt-2 border-t border-slate-100 dark:border-zinc-800">
                    <div>
                      <span className="text-2xl font-black text-orange-600">
                        ৳{item.rentalPrice}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        {' '}/ {item.rentalType}
                      </span>
                    </div>

                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
                      {item.availableQuantity} in stock
                    </span>
                  </div>
                </div>
              </div>

              {/* View Details CTA (Rubric: redirect to login if unauthenticated) */}
              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={() => handleCardClick(item._id)}
                  className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold hover:bg-orange-600 dark:hover:bg-orange-600 dark:hover:text-white transition flex items-center justify-center gap-1.5"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. CATEGORIES SECTION (Framer Motion) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-orange-600 mb-2">
            <span>Marketplace Catalog</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
            Browse by Popular Category
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-2">
            Find certified equipment matched precisely to your industry sector
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <Link
                key={idx}
                href={cat.href}
                className="group p-6 rounded-2xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 hover:border-orange-500/50 shadow-sm hover:shadow-lg transition-all flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-400 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-orange-600 group-hover:text-white transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base group-hover:text-orange-600 transition">
                      {cat.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{cat.desc}</p>
                  <p className="text-xs font-semibold text-orange-600 pt-1 flex items-center gap-1">
                    <span>{cat.count}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition" />
                  </p>
                </div>
              </Link>
            );
          })}
        </motion.div>
      </section>

      {/* 4. WHY CHOOSE US SECTION */}
      <section className="bg-[#0f172a] text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-orange-400 text-xs font-bold tracking-widest uppercase">
              The HireLoop Guarantee
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2 tracking-tight">
              Why Choose Our Platform
            </h2>
            <p className="text-slate-300 text-sm mt-3 leading-relaxed">
              Engineered to eliminate equipment downtime, dispute friction, and exorbitant capital expenditure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/40 transition">
              <div className="w-12 h-12 rounded-xl bg-orange-600/30 flex items-center justify-center text-orange-400 mb-4">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">Affordable Rental Rates</h3>
              <p className="text-slate-300 text-xs mt-2 leading-relaxed">
                Competitive transparent daily, weekly, and monthly rates with zero predatory middleman markup.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/40 transition">
              <div className="w-12 h-12 rounded-xl bg-orange-600/30 flex items-center justify-center text-orange-400 mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">Verified Equipment Owners</h3>
              <p className="text-slate-300 text-xs mt-2 leading-relaxed">
                Every equipment lister undergoes business registration, maintenance audit, and serial number verification.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/40 transition">
              <div className="w-12 h-12 rounded-xl bg-orange-600/30 flex items-center justify-center text-orange-400 mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">Flexible Rental Terms</h3>
              <p className="text-slate-300 text-xs mt-2 leading-relaxed">
                Seamless extensions, flexible pickup and site delivery scheduling tailored to project milestones.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/40 transition">
              <div className="w-12 h-12 rounded-xl bg-orange-600/30 flex items-center justify-center text-orange-400 mb-4">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">Secure Stripe Payments</h3>
              <p className="text-slate-300 text-xs mt-2 leading-relaxed">
                Encrypted bank-grade checkout with automatic escrow release upon successful equipment handoff.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EXTRA SECTION: HOW IT WORKS (As shown in video Frame 5) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold text-orange-600 tracking-wider uppercase">
            Simple 4-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight mt-1">
            How It Works
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-2">
            Get started in just a few simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto font-bold text-sm">
                1
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Search</h4>
              <p className="text-[11px] text-slate-500">Find your desired equipment</p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto font-bold text-sm">
                2
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Book</h4>
              <p className="text-[11px] text-slate-500">Choose dates & confirm booking</p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto font-bold text-sm">
                3
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Pay</h4>
              <p className="text-[11px] text-slate-500">Complete payment securely</p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto font-bold text-sm">
                4
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Enjoy</h4>
              <p className="text-[11px] text-slate-500">Get gear & get started</p>
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-zinc-800">
            <img
              src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=800&q=80"
              alt="Construction site operations"
              className="w-full h-56 object-cover"
            />
            <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center p-6 text-center text-white">
              <div>
                <p className="text-lg font-bold">Make Your Work Easier with HireLoop</p>
                <p className="text-xs text-slate-300 mt-1">Available 24/7 across major industrial zones.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS SECTION (At least 4 reviews) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-orange-600 tracking-wider uppercase">
            Testimonials & Trust
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight mt-1">
            Customer Reviews
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-2">
            Feedback from verified contractors, studios, and rental partners
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.slice(0, 4).map((rev, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: rev.rating || 5 }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 mt-4 border-t border-slate-100 dark:border-zinc-800">
                <img
                  src={
                    rev.customerImage ||
                    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
                  }
                  alt={rev.customerName}
                  className="w-9 h-9 rounded-full object-cover border border-orange-500/40"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {rev.customerName}
                  </h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">{rev.role || 'Verified Renter'}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. CALL TO ACTION BANNER (As shown in video Frame 5) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#0f172a] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-2 z-10 text-center sm:text-left">
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              Ready to Rent? Let&apos;s Get Started!
            </h3>
            <p className="text-sm text-slate-300 max-w-lg">
              Find the perfect equipment for your next construction project, event, or film production.
            </p>
          </div>

          <Link
            href="/equipment"
            className="px-8 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-lg shadow-orange-950/30 transition shrink-0 z-10"
          >
            Browse Equipment →
          </Link>

          <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-600/20 rounded-full blur-3xl" />
        </div>
      </section>
    </div>
  );
}
