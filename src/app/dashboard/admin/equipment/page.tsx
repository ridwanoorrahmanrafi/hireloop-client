'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';
import Swal from 'sweetalert2';
import { Package, CheckCircle, XCircle, Trash2, Eye, Filter } from 'lucide-react';

interface EquipmentAdminItem {
  _id: string;
  name: string;
  category: string;
  ownerEmail: string;
  rentalPrice: number;
  availableQuantity: number;
  status: 'pending' | 'approved' | 'rejected';
  image: string;
  createdAt: string;
}

export default function AllEquipmentAdminPage() {
  const [equipment, setEquipment] = useState<EquipmentAdminItem[]>([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchEquipment = async () => {
    try {
      const data = await apiFetch<{ equipment: EquipmentAdminItem[] }>(
        `/api/equipment/admin/all?status=${statusFilter}`
      );
      if (data?.equipment) {
        setEquipment(data.equipment);
      }
    } catch (err) {
      console.warn('Fallback loading admin equipment:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, [statusFilter]);

  const handleUpdateStatus = async (id: string, status: 'approved' | 'rejected') => {
    try {
      await apiFetch(`/api/equipment/admin/status/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });

      setEquipment((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status } : item))
      );

      Swal.fire({
        icon: 'success',
        title: `Listing ${status.toUpperCase()}!`,
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err: any) {
      Swal.fire({ icon: 'error', title: 'Action Failed', text: err.message });
    }
  };

  const handleDelete = async (id: string, name: string) => {
    const confirm = await Swal.fire({
      title: 'Delete Equipment?',
      text: `Are you sure you want to permanently delete "${name}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ea580c',
      cancelButtonColor: '#78716c',
      confirmButtonText: 'Yes, Delete',
    });

    if (confirm.isConfirmed) {
      try {
        await apiFetch(`/api/equipment/${id}`, { method: 'DELETE' });
        setEquipment((prev) => prev.filter((item) => item._id !== id));
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (err: any) {
        Swal.fire({ icon: 'error', title: 'Delete Failed', text: err.message });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
            Equipment Approval Queue & Catalog
          </h1>
          <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
            Review submitted machinery listings, inspect owner details, and approve for marketplace visibility
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700">
          {['all', 'pending', 'approved', 'rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition ${
                statusFilter === status
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-300 hover:text-stone-900'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center text-stone-500">
          <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-sm font-semibold">Loading catalog...</p>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 text-stone-500 uppercase tracking-wider font-bold">
                <tr>
                  <th className="px-6 py-4">Equipment</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Owner Email</th>
                  <th className="px-6 py-4">Rate</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Approval Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {equipment.map((item) => (
                  <tr key={item._id} className="hover:bg-stone-50/50 dark:hover:bg-stone-800/30 transition">
                    <td className="px-6 py-4 font-bold text-stone-900 dark:text-stone-100">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt=""
                          className="w-10 h-10 rounded-lg object-cover shrink-0"
                        />
                        <span className="line-clamp-1">{item.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-stone-600 dark:text-stone-300">
                      <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 font-medium">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-stone-500 font-mono">
                      {item.ownerEmail}
                    </td>
                    <td className="px-6 py-4 font-black text-orange-600 text-sm">
                      ৳{item.rentalPrice}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          item.status === 'approved'
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800/40'
                            : item.status === 'rejected'
                            ? 'bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-800/40'
                            : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800/40'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-1.5">
                      <Link
                        href={`/equipment/${item._id}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:text-orange-600 font-bold transition"
                        title="View Full Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </Link>

                      {item.status !== 'approved' && (
                        <button
                          onClick={() => handleUpdateStatus(item._id, 'approved')}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition"
                          title="Approve Equipment"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                      )}

                      {item.status !== 'rejected' && (
                        <button
                          onClick={() => handleUpdateStatus(item._id, 'rejected')}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-amber-400 text-amber-700 hover:bg-amber-50 font-bold transition"
                          title="Reject Equipment"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      )}

                      <button
                        onClick={() => handleDelete(item._id, item.name)}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition"
                        title="Delete Equipment"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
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
