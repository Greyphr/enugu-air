/**
 * Book Flights Page - Step 4: Fare Summary
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plane, Calendar, MapPin, Clock, User, Shield, CreditCard, ChevronRight, ChevronLeft, AlertCircle, CheckCircle, Tag } from 'lucide-react';
import { formatCurrency, formatDate, formatTime, formatDuration, cn } from '@/lib/utils';
import { Button, Card, Badge } from '@/components/ui';
import { useBookingStore } from '@/lib/hooks/useBooking';
import { FareSummary } from '@/components/booking/FareSummary';

const SERVICE_LABELS: Record<string, { name: string; price: number }> = {
  EXTRA_BAG: { name: 'Extra Baggage (23kg)', price: 15000 },
  SEAT_SEL: { name: 'Preferred Seat Selection', price: 5000 },
  WIFI: { name: 'In-flight WiFi (Full Flight)', price: 8000 },
};

const CABIN_LABELS: Record<string, string> = {
  economy: 'Economy',
  premium: 'Premium Economy',
  business: 'Business',
  first: 'First',
};

export default function BookSummaryPage() {
  const router = useRouter();
  const {
    searchParams,
    selectedOffer,
    selectedFare,
    passengers,
    contact,
    optionalServices,
    setStep,
  } = useBookingStore();

  if (!selectedOffer || !selectedFare || !passengers.length || !contact) {
    return (
      <div className="section">
        <div className="container-app">
          <Card className="p-12 text-center max-w-md mx-auto">
            <AlertCircle className="h-16 w-16 text-status-warning mx-auto mb-6" aria-hidden="true" />
            <h2 className="heading-2 mb-2">Incomplete Booking</h2>
            <p className="text-surface-600 dark:text-surface-400 mb-6">
              Please complete the previous steps before viewing the summary.
            </p>
            <Button onClick={() => router.push('/book/passengers')}>
              Continue Booking
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  const segment = selectedOffer.segments[0];
  const isReturn = selectedOffer.segments.length > 1 && selectedOffer.segments[1];

  const baseTotal = selectedFare.price.baseFare * passengers.length;
  const taxesTotal = selectedFare.price.taxes * passengers.length;
  const feesTotal = selectedFare.price.fees * passengers.length;
  const servicesTotal = optionalServices.reduce((sum, code) => sum + (SERVICE_LABELS[code]?.price || 0), 0) * passengers.length;
  const grandTotal = baseTotal + taxesTotal + feesTotal + servicesTotal;

  return (
    <div className="section">
      <div className="container-app">
        {/* Progress Indicator */}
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
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-600 text-white">
              4
            </div>
          </div>
          <div className="flex items-center justify-between text-sm text-surface-500 dark:text-surface-400">
            <span className="w-10 text-center">Search</span>
            <span className="flex-1 text-center">Select Flight</span>
            <span className="flex-1 text-center">Passengers</span>
            <span className="w-10 text-center font-medium text-brand-600">Summary</span>
          </div>
        </div>

        <FareSummary
          flight={selectedOffer}
          fare={selectedFare}
          passengers={passengers}
          contact={contact}
          optionalServices={optionalServices}
          currency="NGN"
          onProceed={() => {
            setStep('payment');
            router.push('/book/payment');
          }}
          onBack={() => router.push('/book/passengers')}
        />
      </div>
    </div>
  );
}