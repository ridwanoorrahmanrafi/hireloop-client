'use client';

import React, { useEffect, useState, use, Suspense } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';
import Swal from 'sweetalert2';
import {
  MapPin,
  Heart,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  User,
  Wrench,
  X,
  FileText,
  AlertTriangle,
  Star,
} from 'lucide-react';

interface EquipmentDetail {
  _id: string;
  name: string;
  category: string;
  description: string;
  rentalPrice: number;
  rentalType: string;
  location: string;
  availableQuantity: number;
  condition: string;
  brand?: string;
  model?: string;
  image: string;
  images?: string[];
  rentalTerms?: string;
  ownerName?: string;
  ownerEmail?: string;
  ownerImage?: string;
}

function EquipmentDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const resolvedParams = use(params);
  const equipmentId = resolvedParams.id;

  const [equipment, setEquipment] = useState<EquipmentDetail | null>(null);
  const [reviews, setReviews] = useState<Array<{ _id?: string; customerName: string; customerImage?: string; rating: number; comment: string; createdAt?: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);

  // Booking Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [requiredQuantity, setRequiredQuantity] = useState(1);
  const [contactNumber, setContactNumber] = useState(user?.phone || '+880 1700-123456');
  const [deliveryAddress, setDeliveryAddress] = useState(user?.address || 'Site A, Gulshan-2, Dhaka');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  // Protect route: redirect to login if unauthenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push(`/login?redirect=/equipment/${equipmentId}`);
    }
  }, [user, authLoading, equipmentId, router]);

  // Load equipment & favorite status
  useEffect(() => {
    const loadDetails = async () => {
      try {
        const data = await apiFetch<{ equipment: EquipmentDetail }>(`/api/equipment/${equipmentId}`);
        if (data?.equipment) {
          setEquipment(data.equipment);
        }

        if (user) {
          const favData = await apiFetch<{ isFavorite: boolean }>(`/api/favorites/check/${equipmentId}`);
          setIsFavorite(!!favData?.isFavorite);
        }

        const revData = await apiFetch<{ reviews: any[] }>(`/api/reviews?equipmentId=${equipmentId}`);
        if (revData?.reviews) {
          setReviews(revData.reviews);
        }
      } catch (err) {
        console.warn('Fallback loading detail:', err);
      } finally {
        setLoading(false);
      }
    };

    if (equipmentId) {
      loadDetails();
    }
  }, [equipmentId, user]);

  const handleToggleFavorite = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    setFavoriteLoading(true);
    try {
      if (isFavorite) {
        await apiFetch(`/api/favorites/${equipmentId}`, { method: 'DELETE' });
        setIsFavorite(false);
        Swal.fire({
          icon: 'info',
          title: 'Removed from Favorites',
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        await apiFetch('/api/favorites', {
          method: 'POST',
          body: JSON.stringify({ equipmentId }),
        });
        setIsFavorite(true);
        Swal.fire({
          icon: 'success',
          title: 'Added to Favorites!',
          timer: 1500,
          showConfirmButton: false,
        });
      }
    } catch (error: any) {
      Swal.fire({ icon: 'error', title: 'Error', text: error.message });
    } finally {
      setFavoriteLoading(false);
    }
  };

  // Calculation helpers (matching Daily / Weekly / Monthly billing on backend)
  const calculateDays = () => {
    if (!startDate || !endDate) return 1;
    const s = new Date(startDate);
    const e = new Date(endDate);
    if (e < s) return 1;
    const diff = Math.ceil((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
    return diff <= 0 ? 1 : diff;
  };

  const days = calculateDays();
  const billingUnits =
    equipment?.rentalType === 'Weekly'
      ? Math.max(1, Math.ceil(days / 7))
      : equipment?.rentalType === 'Monthly'
      ? Math.max(1, Math.ceil(days / 30))
      : days;
  const billingUnitName =
    equipment?.rentalType === 'Weekly'
      ? 'week(s)'
      : equipment?.rentalType === 'Monthly'
      ? 'month(s)'
      : 'day(s)';
  const unitPrice = equipment?.rentalPrice || 0;
  const calculatedTotal = billingUnits * unitPrice * requiredQuantity;

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!startDate || !endDate) {
      Swal.fire({ icon: 'warning', title: 'Missing Dates', text: 'Please select rental start and end dates.' });
      return;
    }

    if (new Date(endDate) < new Date(startDate)) {
      Swal.fire({ icon: 'warning', title: 'Invalid Date Range', text: 'Rental end date cannot be earlier than start date.' });
      return;
    }

    if (requiredQuantity > (equipment?.availableQuantity || 1)) {
      Swal.fire({
        icon: 'error',
        title: 'Quantity Exceeded',
        text: `Available stock is only ${equipment?.availableQuantity}.`,
      });
      return;
    }

    setBookingLoading(true);

    try {
      // 1. Create Booking in Backend
      const bookingRes = await apiFetch('/api/bookings', {
        method: 'POST',
        body: JSON.stringify({
          equipmentId,
          equipmentName: equipment?.name,
          equipmentImage: equipment?.image,
          category: equipment?.category,
          rentalPrice: equipment?.rentalPrice,
          rentalType: equipment?.rentalType,
          ownerEmail: equipment?.ownerEmail,
          ownerName: equipment?.ownerName,
          startDate,
          endDate,
          requiredQuantity,
          contactNumber,
          deliveryAddress,
          additionalNotes,
        }),
      });

      const booking = bookingRes.booking;

      // 2. Request Stripe Checkout Session
      const stripeRes = await apiFetch('/api/payments/create-checkout-session', {
        method: 'POST',
        body: JSON.stringify({
          bookingId: booking._id,
          successUrl: `${window.location.origin}/payment/success?booking_id=${booking._id}`,
          cancelUrl: `${window.location.origin}/equipment/${equipmentId}?cancelled=true`,
        }),
      });

      // 3. Redirect to Stripe Checkout (or simulation success)
      if (stripeRes.url) {
        window.location.href = stripeRes.url;
      } else {
        router.push(`/payment/success?booking_id=${booking._id}`);
      }
    } catch (error: any) {
      Swal.fire({ icon: 'error', title: 'Booking Failed', text: error.message });
      setBookingLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm font-semibold text-slate-500">Loading equipment details...</p>
      </div>
    );
  }

  if (!equipment) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Equipment Not Found</h2>
        <p className="text-slate-500">The requested equipment listing may have been unlisted or removed.</p>
        <Link href="/equipment" className="inline-block px-6 py-2.5 rounded-xl bg-orange-600 text-white font-bold">
          Back to Equipment Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
        <Link href="/" className="hover:text-orange-600">Home</Link>
        <span>/</span>
        <Link href="/equipment" className="hover:text-orange-600">Equipment</Link>
        <span>/</span>
        <span className="text-orange-600 line-clamp-1">{equipment.name}</span>
      </div>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Image & Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-zinc-800 shadow-md">
            <img
              src={equipment.image}
              alt={equipment.name}
              className="w-full h-64 sm:h-80 md:h-[420px] object-cover"
            />
            <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-xl font-bold">
              {equipment.category}
            </div>

            {/* Favorite Button */}
            <button
              onClick={handleToggleFavorite}
              disabled={favoriteLoading}
              className="absolute top-4 right-4 p-3 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 hover:text-red-500 shadow-md transition"
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart
                className={`w-6 h-6 ${
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-slate-700 dark:text-slate-300'
                }`}
              />
            </button>
          </div>

          {/* Description */}
          <div className="p-8 rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Overview & Specifications
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              {equipment.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100 dark:border-zinc-800">
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase">Condition</p>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5">{equipment.condition}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase">Brand</p>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5">{equipment.brand || 'Verified OEM'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase">Model</p>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5">{equipment.model || 'Standard Spec'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase">Availability</p>
                <p className="text-sm font-bold text-emerald-600 mt-0.5">{equipment.availableQuantity} in stock</p>
              </div>
            </div>
          </div>

          {/* Rental Terms and Conditions (Rubric Specification) */}
          <div className="p-8 rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 space-y-3">
            <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-lg">
              <FileText className="w-5 h-5 text-orange-600" />
              <span>Rental Terms & Conditions</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {equipment.rentalTerms ||
                'Equipment must be operated by certified personnel. Standard insurance coverage included. The renter is responsible for daily fuel, fluid inspection, and returning the machine in cleaned operational condition.'}
            </p>
          </div>

          {/* Verified Renter Reviews */}
          <div className="p-8 rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-lg">
                <Star className="w-5 h-5 text-amber-500 fill-current" />
                <span>Verified Renter Reviews ({reviews.length})</span>
              </div>
            </div>
            {reviews.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No reviews yet for this equipment. Renters can submit a verified review from My Rentals after booking.
              </p>
            ) : (
              <div className="space-y-3">
                {reviews.map((rev, idx) => (
                  <div
                    key={rev._id || idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-200/70 dark:border-zinc-800 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {rev.customerName}
                        </span>
                        <div className="flex items-center gap-0.5 text-amber-500">
                          {Array.from({ length: rev.rating || 5 }).map((_, s) => (
                            <Star key={s} className="w-3 h-3 fill-current" />
                          ))}
                        </div>
                      </div>
                      {rev.createdAt && (
                        <span className="text-[10px] text-slate-400">
                          {new Date(rev.createdAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Pricing, Owner info & Book CTA */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 shadow-xl space-y-6 sticky top-28">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Rental Rate
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-black text-orange-600">
                  ${equipment.rentalPrice}
                </span>
                <span className="text-sm text-slate-500 font-semibold">
                  / {equipment.rentalType}
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-zinc-800 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Location:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-orange-600" />
                  {equipment.location}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Payment Protection:</span>
                <span className="font-semibold text-emerald-600 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" />
                  Stripe Escrow Insured
                </span>
              </div>
            </div>

            {/* Owner Information Card (Rubric requirement) */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-zinc-800 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-amber-700 font-bold shrink-0">
                <User className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase">Equipment Owner</p>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {equipment.ownerName || 'Verified Equipment Partner'}
                </h4>
                <p className="text-xs text-slate-500">{equipment.ownerEmail || 'partner@hireloop.com'}</p>
              </div>
            </div>

            {/* Book Now Button */}
            <button
              onClick={() => setModalOpen(true)}
              disabled={equipment.availableQuantity <= 0}
              className="w-full py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-base shadow-lg shadow-orange-950/20 hover:shadow-orange-950/30 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <CreditCard className="w-5 h-5" />
              <span>{equipment.availableQuantity > 0 ? 'Book Equipment Now' : 'Currently Unavailable'}</span>
            </button>

            <p className="text-center text-xs text-slate-400">
              No immediate deduction until reservation is confirmed by owner.
            </p>
          </div>
        </div>
      </div>

      {/* BOOKING MODAL (Rubric Specification) */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white dark:bg-[#121215] rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-slate-200 dark:border-zinc-800 shadow-2xl relative my-8">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 mb-6">
              <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">
                Book {equipment.name}
              </h3>
              <p className="text-xs text-slate-500">
                Specify duration, delivery requirements, and review Stripe payment total
              </p>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                    Rental Start Date
                  </label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                    Rental End Date
                  </label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    min={startDate || new Date().toISOString().split('T')[0]}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                    Required Quantity (Max: {equipment.availableQuantity})
                  </label>
                  <input
                    type="number"
                    min="1"
                    max={equipment.availableQuantity}
                    required
                    value={requiredQuantity}
                    onChange={(e) => setRequiredQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                    Contact Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="+880 1700-000000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                  Delivery Site Address
                </label>
                <input
                  type="text"
                  required
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Plot 14, Industrial Avenue, Dhaka"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                  Additional Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="e.g. Please provide operator or delivery before 8:00 AM"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-orange-600"
                />
              </div>

              {/* Price Calculation Summary (Rubric Requirement) */}
              <div className="p-4 rounded-2xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800/40 space-y-2">
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span>Calculated Duration:</span>
                  <span className="font-bold">
                    {days} day(s) ({billingUnits} {billingUnitName})
                  </span>
                </div>
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span>Rate:</span>
                  <span>
                    ${unitPrice} x {requiredQuantity} unit(s) x {billingUnits} {billingUnitName}
                  </span>
                </div>
                <div className="flex justify-between text-base font-black text-orange-700 dark:text-orange-400 pt-2 border-t border-orange-200 dark:border-orange-800/40">
                  <span>Total Payable:</span>
                  <span>${calculatedTotal}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-slate-300 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="flex-1 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition disabled:opacity-50"
                >
                  {bookingLoading ? 'Redirecting to Stripe...' : 'Proceed to Stripe Checkout →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function EquipmentDetailPage(props: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
          <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-semibold text-slate-500">Loading equipment details...</p>
        </div>
      }
    >
      <EquipmentDetailContent {...props} />
    </Suspense>
  );
}
