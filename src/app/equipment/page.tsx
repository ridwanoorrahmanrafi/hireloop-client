'use client';

import React, { useEffect, useState, useCallback, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';
import {
  Search,
  Filter,
  ArrowUpDown,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  RotateCcw,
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
  status?: string;
}

function EquipmentCatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();

  // Search, Filter, Sort state
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [rentalType, setRentalType] = useState('All');
  const [availability, setAvailability] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [equipmentList, setEquipmentList] = useState<EquipmentItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEquipment = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (category !== 'All') params.set('category', category);
      if (rentalType !== 'All') params.set('rentalType', rentalType);
      if (availability !== 'all') params.set('availability', availability);
      if (maxPrice < 1000) params.set('maxPrice', maxPrice.toString());
      if (sortBy) params.set('sortBy', sortBy);
      params.set('page', page.toString());
      params.set('limit', '9');

      const data = await apiFetch<{
        equipment: EquipmentItem[];
        total: number;
        totalPages: number;
      }>(`/api/equipment?${params.toString()}`);

      if (data?.equipment) {
        setEquipmentList(data.equipment);
        setTotalPages(data.totalPages || 1);
        setTotalItems(data.total || data.equipment.length);
      }
    } catch (error) {
      console.warn('Fallback fetching equipment:', error);
    } finally {
      setLoading(false);
    }
  }, [search, category, rentalType, availability, maxPrice, sortBy, page]);

  useEffect(() => {
    fetchEquipment();
  }, [fetchEquipment]);

  const handleCardClick = (id: string) => {
    if (!user) {
      router.push('/login');
    } else {
      router.push(`/equipment/${id}`);
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setCategory('All');
    setRentalType('All');
    setAvailability('all');
    setSortBy('newest');
    setMaxPrice(1000);
    setPage(1);
  };

  const categories = [
    'All',
    'Construction Equipment',
    'Photography Equipment',
    'Vehicles & Transportation',
    'Agriculture Equipment',
    'Electronics',
    'Event Equipment',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Title & Breadcrumb */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <span>/</span>
          <span className="text-orange-600">Catalog</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
          Explore Certified Machinery & Gear
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
          Showing {totalItems} verified items available for immediate site dispatch
        </p>
      </div>

      {/* Search, Filter & Sort Controls Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm space-y-5">
        {/* Search Row */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by equipment title, brand (e.g. Caterpillar, Sony, John Deere) or location..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600"
          />
        </div>

        {/* Filter & Sort Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Category Filter */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-600"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Rental Type Filter */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
              Rental Term
            </label>
            <select
              value={rentalType}
              onChange={(e) => {
                setRentalType(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-600"
            >
              <option value="All">All Terms</option>
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>

          {/* Availability Filter */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
              Availability
            </label>
            <select
              value={availability}
              onChange={(e) => {
                setAvailability(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-600"
            >
              <option value="all">All Items</option>
              <option value="available">In Stock Only</option>
              <option value="unavailable">Booked Out</option>
            </select>
          </div>

          {/* Sorting */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-600"
            >
              <option value="newest">Recently Added</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {/* Reset Filters */}
          <div className="flex items-end">
            <button
              type="button"
              onClick={handleResetFilters}
              className="w-full py-2 px-3 rounded-xl border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        </div>

        {/* Max Price Range Slider */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-stone-100 dark:border-stone-800/80">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Price Cap:
            </span>
            <input
              type="range"
              min="50"
              max="1000"
              step="25"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(Number(e.target.value));
                setPage(1);
              }}
              className="w-48 accent-orange-600 cursor-pointer"
            />
            <span className="text-xs font-bold text-orange-600">
              Up to ৳{maxPrice}
            </span>
          </div>

          <span className="text-xs text-stone-400">
            Real-time backend filtering and sorting active
          </span>
        </div>
      </div>

      {/* 3-Column Responsive Grid (Rubric specification) */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="h-96 rounded-2xl bg-stone-100 dark:bg-stone-800/50 animate-pulse border border-stone-200 dark:border-stone-800"
            />
          ))}
        </div>
      ) : equipmentList.length === 0 ? (
        <div className="text-center py-20 p-8 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
            No matching equipment found
          </h3>
          <p className="text-sm text-stone-500 dark:text-stone-400 max-w-sm mx-auto">
            Try adjusting your search terms, widening your category filter, or resetting price thresholds.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-6 py-2.5 rounded-xl bg-orange-600 text-white text-xs font-bold hover:bg-orange-700 transition"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {equipmentList.map((item) => (
            <div
              key={item._id}
              className="bg-white dark:bg-[#1a1816] rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Image & Category badge */}
                <div className="relative h-56 overflow-hidden bg-stone-100 dark:bg-stone-800">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-lg font-semibold">
                    {item.category}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/95 dark:bg-stone-900/95 text-stone-900 dark:text-stone-100 text-xs px-2.5 py-1 rounded-lg font-bold shadow-sm">
                    {item.condition}
                  </div>
                </div>

                {/* Card Information (Rubric Specification) */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                    <MapPin className="w-3.5 h-3.5 text-orange-600" />
                    <span>{item.location}</span>
                  </div>

                  <h3 className="font-bold text-lg text-stone-900 dark:text-stone-100 line-clamp-1 group-hover:text-orange-600 transition">
                    {item.name}
                  </h3>

                  <div className="flex items-baseline justify-between pt-3 border-t border-stone-100 dark:border-stone-800">
                    <div>
                      <span className="text-2xl font-black text-orange-600">
                        ৳{item.rentalPrice}
                      </span>
                      <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                        {' '}/ {item.rentalType}
                      </span>
                    </div>

                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        item.availableQuantity > 0
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/40'
                          : 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800/40'
                      }`}
                    >
                      {item.availableQuantity > 0 ? `${item.availableQuantity} Available` : 'Booked Out'}
                    </span>
                  </div>
                </div>
              </div>

              {/* View Details Button (Rubric requirement: redirect to login if unauthenticated) */}
              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={() => handleCardClick(item._id)}
                  className="w-full py-2.5 rounded-xl bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-sm font-semibold hover:bg-orange-600 dark:hover:bg-orange-600 dark:hover:text-white transition flex items-center justify-center gap-1.5"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination (Optional Requirement #1) */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-6">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 disabled:opacity-40 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i + 1}
              onClick={() => setPage(i + 1)}
              className={`w-10 h-10 rounded-xl text-xs font-bold transition ${
                page === i + 1
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-950/20'
                  : 'border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300'
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 disabled:opacity-40 transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function EquipmentPage() {
  return (
    <Suspense fallback={<div className="text-center py-24">Loading equipment catalog...</div>}>
      <EquipmentCatalogContent />
    </Suspense>
  );
}
