/**
 * Root Layout
 */

import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ToastProvider } from '@/components/ui/Toast';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Enugu Air - Book Flights, Manage Trips, Check Flight Status',
  description: 'Enugu Air passenger application. Book domestic and international flights, manage your trips, check flight status, and access your digital boarding passes.',
  keywords: ['Enugu Air', 'flight booking', 'Nigeria airline', 'domestic flights', 'international flights', 'online check-in'],
  authors: [{ name: 'Enugu Air' }],
  creator: 'Enugu Air',
  publisher: 'Enugu Air',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: 'https://enuguairlines.ng',
    siteName: 'Enugu Air',
    title: 'Enugu Air - Fly with Confidence',
    description: 'Book flights, manage trips, and track flight status with Enugu Air.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Enugu Air',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enugu Air',
    description: 'Book flights, manage trips, and track flight status with Enugu Air.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ToastProvider>
          <Providers>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </Providers>
        </ToastProvider>
      </body>
    </html>
  );
}