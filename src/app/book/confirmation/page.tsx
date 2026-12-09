/**
 * Book Flights Page - Step 6: Booking Confirmation
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plane, Calendar, MapPin, Clock, User, Shield, CreditCard, ChevronRight, Download, Share2, Mail, Phone, CheckCircle, Loader2 } from 'lucide-react';
import { formatCurrency, formatDate, formatTime, formatDuration } from '@/lib/utils';
import { Button, Card, Badge } from '@/components/ui';
import { useBookingStore } from '@/lib/hooks/useBooking';
import { BookingConfirmation } from '@/components/booking/BookingConfirmation';

const CABIN_LABELS: Record<string, string> = {
  economy: 'Economy',
  premium: 'Premium Economy',
  business: 'Business',
  first: 'First',
};

export default function BookConfirmationPage() {
  const router = useRouter();
  const {
    bookingResponse,
    selectedOffer,
    selectedFare,
    passengers,
    contact,
    reset,
  } = useBookingStore();

  // For demo, create a mock booking response if none exists
  useEffect(() => {
    if (!bookingResponse && selectedOffer && selectedFare && passengers.length && contact) {
      // In real app, this would come from the booking API
    }
  }, [bookingResponse, selectedOffer, selectedFare, passengers, contact]);

  if (!bookingResponse) {
    return (
      <div className="section">
        <div className="container-app">
          <Card className="p-12 text-center max-w-md mx-auto">
            <Loader2 className="h-16 w-16 text-brand-600 animate-spin mx-auto mb-6" aria-hidden="true" />
            <h2 className="heading-2 mb-2">Confirming Your Booking</h2>
            <p className="text-surface-600 dark:text-surface-400">
              Please wait while we finalize your reservation...
            </p>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container-app">
        {/* Progress Indicator - Complete */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-100 dark:bg-brand-900 text-brand-600">
              1
            </div>
            <div className="flex-1 h-1 bg-brand-600" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-100 dark:bg-brand-900 text-brand-600">
              2
            </div>
            <div className="flex-1 h-1 bg-brand-600" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-100 dark:bg-brand-900 text-brand-600">
              3
            </div>
            <div className="flex-1 h-1 bg-brand-600" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-100 dark:bg-brand-900 text-brand-600">
              4
            </div>
            <div className="flex-1 h-1 bg-brand-600" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-600 text-white">
              5
            </div>
            <div className="flex-1 h-1 bg-brand-600" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-600 text-white">
              6
            </div>
          </div>
          <div className="flex items-center justify-between text-sm text-surface-500 dark:text-surface-400">
            <span className="w-10 text-center">Search</span>
            <span className="flex-1 text-center">Select Flight</span>
            <span className="flex-1 text-center">Passengers</span>
            <span className="w-10 text-center">Summary</span>
            <span className="w-10 text-center">Payment</span>
            <span className="w-10 text-center font-medium text-brand-600">Confirmed</span>
          </div>
        </div>

        <BookingConfirmation
          booking={bookingResponse}
          onNewBooking={() => {
            reset();
            router.push('/book');
          }}
          onViewTrips={() => {
            reset();
            router.push('/trips');
          }}
        />
      </div>
    </div>
  );
}