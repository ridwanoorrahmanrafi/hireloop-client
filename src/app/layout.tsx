import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Suspense } from 'react';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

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
    <html lang="en" className="h-full scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col bg-[#faf8f5] dark:bg-[#121110] text-stone-900 dark:text-stone-100 transition-colors duration-200 antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            <Suspense fallback={<header className="h-20 bg-[#faf8f5] dark:bg-[#151413] border-b border-stone-200" />}>
              <Navbar />
            </Suspense>
            <main className="flex-1">
              <Suspense fallback={<div className="p-12 text-center text-stone-400">Loading...</div>}>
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
