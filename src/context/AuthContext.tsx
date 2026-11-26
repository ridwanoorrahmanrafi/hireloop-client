'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { signInWithGoogle, getGoogleRedirectUser } from '@/lib/firebase';
import Swal from 'sweetalert2';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'customer' | 'owner' | 'admin';
  image?: string;
  phone?: string;
  address?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, image?: string, role?: 'customer' | 'owner') => Promise<boolean>;
  googleLogin: (name?: string, email?: string, image?: string) => Promise<boolean>;
  quickLogin: (role: 'admin' | 'owner' | 'customer') => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<boolean>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  loading: true,
  login: async () => false,
  register: async () => false,
  googleLogin: async () => false,
  quickLogin: async () => {},
  logout: () => {},
  updateProfile: async () => false,
  refreshUser: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Sync session on initial load
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedToken = localStorage.getItem('hireloop_token');
        const storedUser = localStorage.getItem('hireloop_user');

        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));

          // Verify with backend
          try {
            const data = await apiFetch<{ user: User }>('/api/auth/me');
            if (data?.user) {
              setUser(data.user);
              localStorage.setItem('hireloop_user', JSON.stringify(data.user));
            }
          } catch (err) {
            console.warn('Session verification fallback to stored user:', err);
          }
        } else {
          // Handle Firebase redirect fallback result if popup was blocked
          const redirectUser = await getGoogleRedirectUser();
          if (redirectUser?.email) {
            const data = await apiFetch('/api/auth/google', {
              method: 'POST',
              body: JSON.stringify({
                name: redirectUser.displayName || 'Google User',
                email: redirectUser.email,
                image:
                  redirectUser.photoURL ||
                  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
              }),
            });
            if (data?.token && data?.user) {
              saveAuthSession(data.token, data.user);
            }
          }
        }
      } catch (e) {
        console.error('Failed to parse auth storage', e);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const saveAuthSession = (authToken: string, authUser: User) => {
    setToken(authToken);
    setUser(authUser);
    localStorage.setItem('hireloop_token', authToken);
    localStorage.setItem('hireloop_user', JSON.stringify(authUser));
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const data = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      saveAuthSession(data.token, data.user);

      Swal.fire({
        icon: 'success',
        title: 'Welcome Back!',
        text: `Logged in as ${data.user.name} (${data.user.role.toUpperCase()})`,
        timer: 2000,
        showConfirmButton: false,
      });

      return true;
    } catch (error: any) {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: error.message || 'Invalid email or password.',
      });
      return false;
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    image?: string,
    role: 'customer' | 'owner' = 'customer'
  ): Promise<boolean> => {
    try {
      const data = await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password, image, role }),
      });

      saveAuthSession(data.token, data.user);

      Swal.fire({
        icon: 'success',
        title: 'Account Created!',
        text: 'Your registration was successful.',
        timer: 2000,
        showConfirmButton: false,
      });

      return true;
    } catch (error: any) {
      Swal.fire({
        icon: 'error',
        title: 'Registration Error',
        text: error.message || 'Could not complete registration.',
      });
      return false;
    }
  };

  const googleLogin = async (
    customName?: string,
    customEmail?: string,
    customImage?: string
  ): Promise<boolean> => {
    try {
      let name = customName;
      let email = customEmail;
      let image = customImage;

      // If no custom params provided, trigger real Firebase Google Auth popup
      if (!name || !email) {
        try {
          const fbUser = await signInWithGoogle();
          if (!fbUser) {
            // Redirecting via signInWithRedirect fallback
            return false;
          }
          name = fbUser.displayName || 'Google User';
          email = fbUser.email || undefined;
          image = fbUser.photoURL || undefined;
        } catch (fbErr: any) {
          if (fbErr?.code === 'auth/popup-closed-by-user' || fbErr?.code === 'auth/cancelled-popup-request') {
            return false;
          }
          let friendlyMsg = fbErr?.message || 'Firebase Google authentication failed.';
          if (fbErr?.code === 'auth/unauthorized-domain') {
            friendlyMsg = `Domain "${window.location.hostname}" is not authorized in Firebase Console -> Authentication -> Settings -> Authorized domains.`;
          } else if (fbErr?.code === 'auth/operation-not-allowed') {
            friendlyMsg = 'Google Sign-In provider is not enabled in Firebase Console -> Authentication -> Sign-in method.';
          }
          Swal.fire({
            icon: 'error',
            title: 'Google Authentication Error',
            text: friendlyMsg,
          });
          return false;
        }
      }

      if (!email) {
        email = 'google.user@hireloop.com';
      }

      const data = await apiFetch('/api/auth/google', {
        method: 'POST',
        body: JSON.stringify({
          name: name || 'Google User',
          email,
          image: image || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
        }),
      });

      saveAuthSession(data.token, data.user);

      Swal.fire({
        icon: 'success',
        title: 'Google Sign-in Successful!',
        text: `Welcome, ${data.user.name}`,
        timer: 2000,
        showConfirmButton: false,
      });

      return true;
    } catch (error: any) {
      Swal.fire({
        icon: 'error',
        title: 'Google Sign-in Failed',
        text: error.message || 'Could not sign in with Google.',
      });
      return false;
    }
  };

  // Quick Switcher for Demo Admin / Demo Owner shown in video navbar
  const quickLogin = async (role: 'admin' | 'owner' | 'customer') => {
    const creds = {
      admin: { email: 'admin@rentalhub.com', pass: 'Admin123' },
      owner: { email: 'owner@rentalhub.com', pass: 'Owner123' },
      customer: { email: 'customer@rentalhub.com', pass: 'Customer123' },
    }[role];

    await login(creds.email, creds.pass);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('hireloop_token');
    localStorage.removeItem('hireloop_user');

    Swal.fire({
      icon: 'info',
      title: 'Logged Out',
      text: 'You have been safely signed out.',
      timer: 1500,
      showConfirmButton: false,
    });
  };

  const updateProfile = async (data: Partial<User>): Promise<boolean> => {
    try {
      const res = await apiFetch('/api/auth/profile', {
        method: 'PATCH',
        body: JSON.stringify(data),
      });

      if (res?.user) {
        setUser(res.user);
        localStorage.setItem('hireloop_user', JSON.stringify(res.user));
      }

      Swal.fire({
        icon: 'success',
        title: 'Profile Updated',
        text: 'Your profile changes have been saved.',
        timer: 2000,
        showConfirmButton: false,
      });

      return true;
    } catch (error: any) {
      Swal.fire({
        icon: 'error',
        title: 'Update Failed',
        text: error.message || 'Could not update profile.',
      });
      return false;
    }
  };

  const refreshUser = async () => {
    try {
      const data = await apiFetch<{ user: User }>('/api/auth/me');
      if (data?.user) {
        setUser(data.user);
        localStorage.setItem('hireloop_user', JSON.stringify(data.user));
      }
    } catch (e) {
      console.warn('Could not refresh user:', e);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        googleLogin,
        quickLogin,
        logout,
        updateProfile,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
