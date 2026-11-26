'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';
import Swal from 'sweetalert2';
import { Heart, Trash2, Eye, MapPin } from 'lucide-react';

interface FavoriteItem {
  _id: string;
  equipmentId: string;
  equipmentName: string;
  equipmentImage: string;
  category: string;
  rentalPrice: number;
  rentalType: string;
  location: string;
  createdAt: string;
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    try {
      const data = await apiFetch<{ favorites: FavoriteItem[] }>('/api/favorites');
      if (data?.favorites) {
        setFavorites(data.favorites);
      }
    } catch (err) {
      console.warn('Failed to load favorites:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleRemoveFavorite = async (equipmentId: string) => {
    try {
      await apiFetch(`/api/favorites/${equipmentId}`, { method: 'DELETE' });
      setFavorites((prev) => prev.filter((item) => item.equipmentId !== equipmentId));
      Swal.fire({
        icon: 'info',
        title: 'Removed from Favorites',
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error: any) {
      Swal.fire({ icon: 'error', title: 'Error', text: error.message });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
          My Favorite Equipment
        </h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          Machinery and gear saved for upcoming projects and quick reservation
        </p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-stone-500">
          <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-sm font-semibold">Loading saved favorites...</p>
        </div>
      ) : favorites.length === 0 ? (
        <div className="p-12 rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-950/60 text-red-500 flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold">Your favorites list is empty</h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            Click the heart icon on any equipment detail page to bookmark it here for quick booking.
          </p>
          <Link
            href="/equipment"
            className="inline-block px-5 py-2.5 rounded-xl bg-orange-600 text-white text-xs font-bold hover:bg-orange-700 transition"
          >
            Explore Equipment
          </Link>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 text-stone-500 uppercase tracking-wider font-bold">
                <tr>
                  <th className="px-6 py-4">Equipment</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">Rate</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {favorites.map((item) => (
                  <tr key={item._id} className="hover:bg-stone-50/50 dark:hover:bg-stone-800/30 transition">
                    <td className="px-6 py-4 font-bold text-stone-900 dark:text-stone-100">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.equipmentImage}
                          alt={item.equipmentName}
                          className="w-10 h-10 rounded-lg object-cover shrink-0"
                        />
                        <span className="line-clamp-1">{item.equipmentName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-stone-600 dark:text-stone-300">
                      <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 font-medium">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-stone-600 dark:text-stone-300">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-orange-600" />
                        {item.location}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-black text-orange-600 text-sm">
                      ৳{item.rentalPrice} / {item.rentalType}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <Link
                        href={`/equipment/${item.equipmentId}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-bold hover:bg-orange-600 transition"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </Link>
                      <button
                        onClick={() => handleRemoveFavorite(item.equipmentId)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 font-bold transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
