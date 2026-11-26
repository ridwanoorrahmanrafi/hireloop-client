'use client';

import React, { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import Swal from 'sweetalert2';
import { Users, Search, ShieldCheck, Trash2, User } from 'lucide-react';

interface UserItem {
  _id: string;
  name: string;
  email: string;
  role: 'customer' | 'owner' | 'admin';
  image?: string;
  createdAt: string;
}

export default function AllUsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<UserItem[]>([]);
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const data = await apiFetch<{ users: UserItem[] }>('/api/users');
      if (data?.users) {
        setUsers(data.users);
      }
    } catch (err) {
      console.warn('Fallback loading users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Filter & Search handling
  useEffect(() => {
    let result = [...users];

    if (roleFilter !== 'All') {
      result = result.filter((u) => u.role.toLowerCase() === roleFilter.toLowerCase());
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      );
    }

    setFilteredUsers(result);
  }, [users, roleFilter, search]);

  const handleChangeRole = async (userId: string, newRole: string) => {
    try {
      await apiFetch(`/api/users/role/${userId}`, {
        method: 'PATCH',
        body: JSON.stringify({ role: newRole }),
      });

      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, role: newRole as any } : u))
      );

      Swal.fire({
        icon: 'success',
        title: 'Role Updated!',
        text: `User role has been changed to ${newRole.toUpperCase()}.`,
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err: any) {
      Swal.fire({ icon: 'error', title: 'Update Failed', text: err.message });
    }
  };

  const handleDeleteUser = async (userId: string, name: string) => {
    const confirm = await Swal.fire({
      title: 'Delete User Account?',
      text: `Are you sure you want to delete user ${name}? This action cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ea580c',
      cancelButtonColor: '#78716c',
      confirmButtonText: 'Yes, Delete',
    });

    if (confirm.isConfirmed) {
      try {
        await apiFetch(`/api/users/${userId}`, { method: 'DELETE' });
        setUsers((prev) => prev.filter((u) => u._id !== userId));
        Swal.fire({
          icon: 'success',
          title: 'User Removed',
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (err: any) {
        Swal.fire({ icon: 'error', title: 'Error', text: err.message });
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Title & Filter Tabs (Matching Video Frame 11) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
            Registered Users ({users.length})
          </h1>
          <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
            Assign platform roles, manage permissions, or delete accounts
          </p>
        </div>

        {/* Filter Pills (All, Customer, Owner, Admin) */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 self-start sm:self-auto">
          {['All', 'Customer', 'Owner', 'Admin'].map((tab) => (
            <button
              key={tab}
              onClick={() => setRoleFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                roleFilter === tab
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input Bar (Matching Video Frame 11) */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users by name or email..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-orange-600"
        />
      </div>

      {/* Users Table (Matching Video Frame 11) */}
      {loading ? (
        <div className="p-12 text-center text-stone-500">
          <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-sm font-semibold">Loading users directory...</p>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-[#1a1816] border border-stone-200 dark:border-stone-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 text-stone-500 uppercase tracking-wider font-bold">
                <tr>
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Current Role</th>
                  <th className="px-6 py-4">Joined Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {filteredUsers.map((u) => (
                  <tr key={u._id} className="hover:bg-stone-50/50 dark:hover:bg-stone-800/30 transition">
                    {/* User info */}
                    <td className="px-6 py-4 font-bold text-stone-900 dark:text-stone-100">
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            u.image ||
                            'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
                          }
                          alt=""
                          className="w-9 h-9 rounded-full object-cover shrink-0 border border-stone-200 dark:border-stone-700"
                        />
                        <span>{u.name}</span>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-6 py-4 font-mono text-stone-600 dark:text-stone-300">
                      {u.email}
                    </td>

                    {/* Role changer dropdown (Rubric Requirement) */}
                    <td className="px-6 py-4">
                      <select
                        value={u.role || 'customer'}
                        onChange={(e) => handleChangeRole(u._id, e.target.value)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition focus:outline-none ${
                          u.role === 'admin'
                            ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800/50'
                            : u.role === 'owner'
                            ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/50'
                            : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700'
                        }`}
                      >
                        <option value="customer">Customer</option>
                        <option value="owner">Owner</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>

                    {/* Joined Date */}
                    <td className="px-6 py-4 text-stone-500">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>

                    {/* Delete action */}
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleDeleteUser(u._id, u.name)}
                        className="p-2 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition"
                        title="Delete user account"
                      >
                        <Trash2 className="w-4 h-4" />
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
