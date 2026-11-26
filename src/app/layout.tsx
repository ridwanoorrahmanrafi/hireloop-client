import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Suspense } from 'react';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'HireLoop | Industrial & Commercial Equipment Rental Platform',
  description:
    'Rent certified heavy machinery, cinema gear, agricultural tractors, and commercial vehicles with guaranteed delivery, verified owners, and secure Stripe checkout.',
  keywords: 'equipment rental, heavy machinery, camera rental, excavator, tractor rental, hireloop',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${inter.variable} ${inter.className} min-h-screen flex flex-col bg-[#f8fafc] dark:bg-[#09090b] text-slate-900 dark:text-slate-100 transition-colors duration-200 antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            <Suspense fallback={<header className="h-20 bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800" />}>
              <Navbar />
            </Suspense>
            <main className="flex-1">
              <Suspense fallback={<div className="p-12 text-center text-slate-400">Loading platform...</div>}>
                {children}
              </Suspense>
            </main>
            <Footer />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
