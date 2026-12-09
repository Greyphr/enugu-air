/**
 * Check-in Page
 */

'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Plane, Calendar, MapPin, Clock, User, CheckCircle, AlertCircle, Loader2, ArrowRight, Armchair, Luggage, QrCode } from 'lucide-react';
import { formatTime, formatDate, formatDuration, cn } from '@/lib/utils';
import { Button, Card, Badge, Input, Modal, Skeleton, SkeletonTripCard } from '@/components/ui';
import { useTrip } from '@/lib/hooks/useQueries';
import { useCheckIn } from '@/lib/hooks/useQueries';
import { useToast } from '@/components/ui/Toast';
import type { Trip, TripPassenger } from '@/types';

const CABIN_LABELS: Record<string, string> = {
  economy: 'Economy',
  premium: 'Premium Economy',
  business: 'Business',
  first: 'First',
};

export default function CheckInPage() {
  const params = useParams();
  const router = useRouter();
  const { toast, success, error } = useToast();
  const pnr = params.pnr as string;

  const { data: trip, isLoading } = useTrip(pnr);
  const checkIn = useCheckIn();
  const [selectedPassengers, setSelectedPassengers] = useState<string[]>([]);
  const [step, setStep] = useState<'select' | 'seats' | 'confirm' | 'complete'>('select');
  const [boardingPasses, setBoardingPasses] = useState<string[]>([]);
  const [showSeatMap, setShowSeatMap] = useState(false);

  const handlePassengerToggle = (passengerId: string) => {
    setSelectedPassengers(prev =>
      prev.includes(passengerId)
        ? prev.filter(id => id !== passengerId)
        : [...prev, passengerId]
    );
  };

  const handleCheckIn = async () => {
    if (selectedPassengers.length === 0) return;

    try {
      const result = await checkIn.mutateAsync({ pnr, passengerIds: selectedPassengers });
      setBoardingPasses(result.boardingPassUrls);
      setStep('complete');
      success('Checked In', 'Your boarding passes are ready');
    } catch (err) {
      error('Error', 'Check-in failed. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <div className="section">
        <div className="container-app max-w-3xl mx-auto">
          <div className="mb-8">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64 mt-2" />
          </div>
          <SkeletonTripCard />
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="section">
        <div className="container-app max-w-3xl mx-auto text-center py-16">
          <AlertCircle className="h-16 w-16 text-status-warning mx-auto mb-6" aria-hidden="true" />
          <h1 className="heading-2 mb-2">Booking Not Found</h1>
          <p className="text-surface-600 dark:text-surface-400 mb-6">
            We couldn't find a booking with reference {pnr}.
          </p>
          <Button onClick={() => router.push('/trips')}>Back to My Trips</Button>
        </div>
      </div>
    );
  }

  const firstFlight = trip.flights[0];
  const isCheckInAvailable = trip.checkInAvailable && firstFlight && new Date(firstFlight.departureTime) > new Date();

  if (!isCheckInAvailable) {
    return (
      <div className="section">
        <div className="container-app max-w-3xl mx-auto">
          <Card className="p-8 text-center">
            <AlertCircle className="h-16 w-16 text-status-warning mx-auto mb-6" aria-hidden="true" />
            <h1 className="heading-2 mb-2">Check-in Not Available</h1>
            <p className="text-surface-600 dark:text-surface-400 mb-6">
              Online check-in opens 24 hours before departure and closes 60 minutes before departure.
            </p>
            {firstFlight && (
              <p className="text-surface-600 dark:text-surface-400 mb-6">
                Flight: Enugu Air {firstFlight.flightNumber} · {formatDate(firstFlight.departureTime, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            )}
            <Button variant="outline" onClick={() => router.push('/trips')}>Back to My Trips</Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container-app max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-100 dark:bg-brand-900 text-brand-600">
              1
            </div>
            <div className="flex-1 h-1 bg-brand-600" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-600 text-white">
              2
            </div>
            <div className="flex-1 h-1 bg-surface-200 dark:bg-surface-700" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-surface-100 dark:bg-surface-800 text-surface-400">
              3
            </div>
          </div>
          <div className="flex items-center justify-between text-sm text-surface-500 dark:text-surface-400">
            <span className="w-10 text-center font-medium text-brand-600">Select Passengers</span>
            <span className="flex-1 text-center">Seats</span>
            <span className="w-10 text-center">Boarding Pass</span>
          </div>
        </div>

        {/* Flight Info */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                <Plane className="h-6 w-6 text-brand-600" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-surface-900 dark:text-surface-50">
                  Enugu Air {firstFlight.flightNumber}
                </p>
                <p className="text-sm text-surface-500 dark:text-surface-400">
                  {firstFlight.origin.city} → {firstFlight.destination.city}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">
                {formatTime(firstFlight.departureTime)}
              </p>
              <p className="text-sm text-surface-500 dark:text-surface-400">
                {formatDate(firstFlight.departureTime, { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
            </div>
          </div>
        </Card>

        {/* Step 1: Select Passengers */}
        {step === 'select' && (
          <Card className="p-6">
            <h2 className="heading-3 mb-6">Select Passengers to Check In</h2>
            <p className="text-surface-600 dark:text-surface-400 mb-6">
              Choose which passengers to check in for this flight.
            </p>

            <div className="space-y-3">
              {trip.passengers.map((passenger: TripPassenger) => {
                const flightPassenger = firstFlight ? trip.flights[0] : null;
                const alreadyCheckedIn = flightPassenger?.checkInStatus === 'checked_in';
                return (
                  <button
                    key={passenger.id}
                    type="button"
                    onClick={() => !alreadyCheckedIn && handlePassengerToggle(passenger.id)}
                    disabled={alreadyCheckedIn}
                    className={cn(
                      'w-full p-4 rounded-xl border-2 transition-colors text-left',
                      selectedPassengers.includes(passenger.id)
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30'
                        : 'border-border hover:border-brand-300 dark:hover:border-brand-700',
                      alreadyCheckedIn && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        'flex h-6 w-6 items-center justify-center rounded border-2',
                        selectedPassengers.includes(passenger.id)
                          ? 'bg-brand-600 border-brand-600'
                          : 'border-surface-300 dark:border-surface-600'
                      )}>
                        {selectedPassengers.includes(passenger.id) && (
                          <CheckCircle className="h-4 w-4 text-white" aria-hidden="true" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-surface-900 dark:text-surface-50">
                          {passenger.name}
                        </p>
                        <p className="text-sm text-surface-500 dark:text-surface-400">
                          {CABIN_LABELS[firstFlight?.cabinClass || 'economy']} · Seat: {firstFlight?.seat || 'Unassigned'}
                        </p>
                      </div>
                      {alreadyCheckedIn && (
                        <Badge variant="success" size="sm">Checked In</Badge>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex gap-3">
              <Button variant="secondary" onClick={() => router.push(`/trips/${pnr}`)} className="flex-1">
                Back
              </Button>
              <Button
                onClick={() => setStep('seats')}
                disabled={selectedPassengers.length === 0 || checkIn.isPending}
                loading={checkIn.isPending}
                className="flex-1"
              >
                Continue to Seats
                <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
              </Button>
            </div>
          </Card>
        )}

        {/* Step 2: Seat Selection */}
        {step === 'seats' && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="heading-3">Select Seats</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowSeatMap(!showSeatMap)}>
                {showSeatMap ? 'Hide Map' : 'View Seat Map'}
              </Button>
            </div>

            {showSeatMap && (
              <div className="mb-6 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                <p className="text-center text-sm text-surface-600 dark:text-surface-400">
                  Seat map visualization would be displayed here.
                </p>
                <div className="grid grid-cols-10 gap-1 mt-4 max-w-md mx-auto">
                  {Array.from({ length: 30 }).map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        'aspect-square flex items-center justify-center text-xs rounded',
                        i % 3 === 0 ? 'bg-brand-100 dark:bg-brand-900 text-brand-700 dark:text-brand-300' : 'bg-surface-200 dark:bg-surface-700'
                      )}
                    >
                      {String.fromCharCode(65 + (i % 4))}{Math.floor(i / 4) + 1}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              {selectedPassengers.map((passengerId) => {
                const passenger = trip.passengers.find((p: TripPassenger) => p.id === passengerId);
                return (
                  <div key={passengerId} className="p-4 rounded-xl border border-border">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                        <User className="h-5 w-5 text-brand-600" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-medium text-surface-900 dark:text-surface-50">{passenger?.name}</p>
                        <p className="text-sm text-surface-500">Current: {firstFlight?.seat || 'Unassigned'}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {['A', 'B', 'C', 'D'].map((letter) => (
                        <button
                          key={letter}
                          type="button"
                          className="py-2 px-3 rounded-lg border border-border text-sm font-medium hover:bg-brand-50 dark:hover:bg-brand-900/30 transition-colors"
                        >
                          {letter}{Math.floor(Math.random() * 20) + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex gap-3">
              <Button variant="secondary" onClick={() => setStep('select')} className="flex-1">
                <ArrowRight className="h-4 w-4 mr-2 rotate-180" aria-hidden="true" />
                Back
              </Button>
              <Button onClick={() => setStep('confirm')} className="flex-1">
                Continue
                <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: Confirm */}
        {step === 'confirm' && (
          <Card className="p-6">
            <h2 className="heading-3 mb-6">Confirm Check-in</h2>
            <p className="text-surface-600 dark:text-surface-400 mb-6">
              Review your check-in details before confirming.
            </p>

            <div className="space-y-3 mb-6">
              {selectedPassengers.map((passengerId) => {
                const passenger = trip.passengers.find((p: TripPassenger) => p.id === passengerId);
                return (
                  <div key={passengerId} className="flex items-center justify-between p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                        <User className="h-4 w-4 text-brand-600" aria-hidden="true" />
                      </div>
                      <span className="font-medium text-surface-900 dark:text-surface-50">{passenger?.name}</span>
                    </div>
                    <Badge variant="primary">{CABIN_LABELS[firstFlight?.cabinClass || 'economy']}</Badge>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep('seats')} className="flex-1">
                <ArrowRight className="h-4 w-4 mr-2 rotate-180" aria-hidden="true" />
                Back
              </Button>
              <Button onClick={handleCheckIn} loading={checkIn.isPending} className="flex-1">
                Complete Check-in
              </Button>
            </div>
          </Card>
        )}

        {/* Step 4: Complete */}
        {step === 'complete' && (
          <div className="space-y-6">
            <div className="text-center py-8">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" aria-hidden="true" />
              </div>
              <h1 className="heading-1 mb-2">Check-in Complete!</h1>
              <p className="text-lg text-surface-600 dark:text-surface-400">
                {selectedPassengers.length} passenger{selectedPassengers.length !== 1 ? 's' : ''} checked in successfully.
              </p>
            </div>

            <Card className="p-6">
              <h2 className="heading-3 mb-4">Boarding Passes</h2>
              <div className="space-y-4">
                {boardingPasses.map((url, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-border">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                        <QrCode className="h-6 w-6 text-brand-600" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-medium text-surface-900 dark:text-surface-50">Passenger {i + 1}</p>
                        <p className="text-sm text-surface-500">Boarding Pass Ready</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">View</Button>
                  </div>
                ))}
              </div>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => router.push(`/trips/${pnr}`)} className="flex-1">
                Back to Trip
              </Button>
              <Button onClick={() => router.push('/trips')} className="flex-1">
                My Trips
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}