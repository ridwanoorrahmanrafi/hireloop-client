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
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
          My Favorite Equipment
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Machinery and gear saved for upcoming projects and quick reservation
        </p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-500">
          <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-sm font-semibold">Loading saved favorites...</p>
        </div>
      ) : favorites.length === 0 ? (
        <div className="p-12 rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-950/60 text-red-500 flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold">Your favorites list is empty</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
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
        <div className="rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-zinc-800 text-slate-500 uppercase tracking-wider font-bold">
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
                  <tr key={item._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition">
                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-slate-100">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.equipmentImage}
                          alt={item.equipmentName}
                          className="w-10 h-10 rounded-lg object-cover shrink-0"
                        />
                        <span className="line-clamp-1">{item.equipmentName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-block whitespace-nowrap px-2.5 py-1 rounded-md bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-slate-300 font-medium">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-orange-600" />
                        {item.location}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-black text-orange-600 text-sm whitespace-nowrap">
                      ${item.rentalPrice} / {item.rentalType}
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Link
                          href={`/equipment/${item.equipmentId}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold hover:bg-orange-600 transition"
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
                      </div>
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
