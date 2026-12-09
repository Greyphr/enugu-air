/**
 * Book Flights Page - Step 5: Payment
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plane, Calendar, MapPin, Clock, User, Shield, CreditCard, ChevronRight, ChevronLeft, AlertCircle, CheckCircle, Lock, Loader2 } from 'lucide-react';
import { formatCurrency, formatDate, formatTime, formatDuration, cn } from '@/lib/utils';
import { Button, Card, Badge, Input, Modal } from '@/components/ui';
import { useBookingStore } from '@/lib/hooks/useBooking';
import { useCreateBooking, useProcessPayment } from '@/lib/hooks/useQueries';
import { PaymentForm } from '@/components/booking/PaymentForm';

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

export default function BookPaymentPage() {
  const router = useRouter();
  const {
    searchParams,
    selectedOffer,
    selectedFare,
    passengers,
    contact,
    optionalServices,
    setStep,
    setBookingResponse,
  } = useBookingStore();

  const createBooking = useCreateBooking();
  const processPayment = useProcessPayment();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [bookingResponse, setBookingResponseState] = useState<any>(null);

  if (!selectedOffer || !selectedFare || !passengers.length || !contact) {
    return (
      <div className="section">
        <div className="container-app">
          <Card className="p-12 text-center max-w-md mx-auto">
            <AlertCircle className="h-16 w-16 text-status-warning mx-auto mb-6" aria-hidden="true" />
            <h2 className="heading-2 mb-2">Incomplete Booking</h2>
            <p className="text-surface-600 dark:text-surface-400 mb-6">
              Please complete the previous steps before proceeding to payment.
            </p>
            <Button onClick={() => router.push('/book/summary')}>
              Back to Summary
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

  const handlePaymentSubmit = async (paymentData: any) => {
    setIsProcessing(true);
    try {
      // Process payment first
      await processPayment.mutateAsync({
        bookingId: 'temp',
        paymentDetails: paymentData,
      });

      // Then create booking
      const booking = await createBooking.mutateAsync({
        flightOfferId: selectedOffer.id,
        selectedFareCode: selectedFare.code,
        passengers,
        contact,
        optionalServices,
      });

      setBookingResponse(booking);
      setBookingResponseState(booking);
      setShowSuccess(true);
    } catch (error) {
      console.error('Payment/Booking failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (showSuccess && bookingResponse) {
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
            </div>
            <div className="flex items-center justify-between text-sm text-surface-500 dark:text-surface-400">
              <span className="w-10 text-center">Search</span>
              <span className="flex-1 text-center">Select Flight</span>
              <span className="flex-1 text-center">Passengers</span>
              <span className="w-10 text-center">Summary</span>
              <span className="w-10 text-center font-medium text-brand-600">Payment</span>
            </div>
          </div>

          <div className="max-w-2xl mx-auto text-center py-12">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 mx-auto mb-6">
              <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" aria-hidden="true" />
            </div>
            <h1 className="heading-1 mb-2">Payment Successful!</h1>
            <p className="text-lg text-surface-600 dark:text-surface-400 mb-8">
              Your booking is being confirmed. Redirecting to confirmation...
            </p>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-4 border-brand-200 border-t-brand-600 animate-spin mx-auto" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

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
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-100 dark:bg-brand-900 text-brand-600">
              4
            </div>
            <div className="flex-1 h-1 bg-brand-600" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-600 text-white">
              5
            </div>
          </div>
          <div className="flex items-center justify-between text-sm text-surface-500 dark:text-surface-400">
            <span className="w-10 text-center">Search</span>
            <span className="flex-1 text-center">Select Flight</span>
            <span className="flex-1 text-center">Passengers</span>
            <span className="w-10 text-center">Summary</span>
            <span className="w-10 text-center font-medium text-brand-600">Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <PaymentForm
              flight={selectedOffer}
              fare={selectedFare}
              passengers={passengers}
              contact={contact}
              optionalServices={optionalServices}
              currency="NGN"
              totalAmount={grandTotal}
              onSubmit={handlePaymentSubmit}
              onBack={() => router.push('/book/summary')}
              isLoading={isProcessing}
            />
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h2 className="heading-4 mb-6 flex items-center gap-2">
                <Lock className="h-6 w-6 text-brand-600" aria-hidden="true" />
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                    <Plane className="h-5 w-5 text-brand-600" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-surface-900 dark:text-surface-50 truncate">
                      Enugu Air {segment.flightNumber}
                    </p>
                    <p className="text-sm text-surface-500 dark:text-surface-400">
                      {segment.origin.city} → {segment.destination.city}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                    <Calendar className="h-5 w-5 text-brand-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-medium text-surface-900 dark:text-surface-50">
                      {formatDate(segment.departureTime, { weekday: 'short', day: 'numeric', month: 'short' })}
                    </p>
                    <p className="text-sm text-surface-500 dark:text-surface-400">
                      {formatTime(segment.departureTime)} – {formatTime(segment.arrivalTime)}
                    </p>
                  </div>
                </div>

                {isReturn && (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                      <Plane className="h-5 w-5 text-brand-600" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-surface-900 dark:text-surface-50">
                        Return: {isReturn.flightNumber}
                      </p>
                      <p className="text-sm text-surface-500 dark:text-surface-400">
                        {formatDate(isReturn.departureTime, { weekday: 'short', day: 'numeric', month: 'short' })}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3 border-t border-border pt-4">
                <div className="flex justify-between text-surface-600 dark:text-surface-400">
                  <span>{CABIN_LABELS[selectedFare.cabinClass]} × {passengers.length}</span>
                  <span className="font-medium">{formatCurrency(selectedFare.price.total * passengers.length)}</span>
                </div>
                {servicesTotal > 0 && (
                  <div className="flex justify-between text-surface-600 dark:text-surface-400">
                    <span>Additional Services</span>
                    <span className="font-medium">{formatCurrency(servicesTotal)}</span>
                  </div>
                )}
                <div className="flex justify-between text-surface-600 dark:text-surface-400">
                  <span>Taxes & Fees</span>
                  <span className="font-medium">{formatCurrency((selectedFare.price.taxes + selectedFare.price.fees) * passengers.length)}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between">
                  <span className="font-semibold text-surface-900 dark:text-surface-50">Total</span>
                  <span className="font-bold text-brand-600 dark:text-brand-400 text-lg">{formatCurrency(grandTotal)}</span>
                </div>
              </div>

              <div className="mt-4 p-3 rounded-lg bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800">
                <div className="flex items-center gap-2 text-sm text-green-800 dark:text-green-200">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  <span>Secure payment - We don't store card details</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}