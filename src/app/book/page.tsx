/**
 * Book Flights Page - Step 1: Flight Search
 */

'use client';

import { useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Plane, ArrowRight, ArrowLeft, ChevronRight } from 'lucide-react';
import { airports, getAirportByCode } from '@/lib/mock-data/airports';
import { formatDate, cn } from '@/lib/utils';
import { Button, Card, Badge, Skeleton } from '@/components/ui';
import { AirportSelector, DatePicker, PassengerSelector, CabinClassSelector } from '@/components/booking';
import { useBookingStore } from '@/lib/hooks/useBooking';
import { useFlightSearch } from '@/lib/hooks/useQueries';
import type { FlightSearchParams } from '@/types';

function BookPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const {
    searchParams: stateSearchParams,
    setSearchParams,
    setStep,
    currentStep,
  } = useBookingStore();

  // Ensure we have valid search params (store initializes with defaults, but TypeScript needs help)
  const params: FlightSearchParams = stateSearchParams ?? {
    origin: 'ENU',
    destination: 'LOS',
    departureDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    passengers: { adults: 1, children: 0, infants: 0 },
    cabinClass: 'economy',
    tripType: 'one-way',
  };

  // Initialize from URL params
  useEffect(() => {
    const from = searchParams.get('from');
    const to = searchParams.get('to');
    if (from || to) {
      setSearchParams({
        ...(stateSearchParams ?? {
          origin: 'ENU',
          destination: 'LOS',
          departureDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          passengers: { adults: 1, children: 0, infants: 0 },
          cabinClass: 'economy' as const,
          tripType: 'one-way' as const,
        }),
        origin: from || (stateSearchParams?.origin ?? 'ENU'),
        destination: to || (stateSearchParams?.destination ?? 'LOS'),
      });
    }
  }, [searchParams, stateSearchParams, setSearchParams]);

  const { data: searchData, isLoading } = useFlightSearch(params);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('results');
    router.push('/book/results');
  };

  return (
    <div className="section">
      <div className="container-app">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full font-medium',
              currentStep === 'search' ? 'bg-brand-600 text-white' : 'bg-brand-100 dark:bg-brand-900 text-brand-600'
            )}>
              1
            </div>
            <div className={cn(
              'flex-1 h-1',
              currentStep !== 'search' ? 'bg-brand-600' : 'bg-surface-200 dark:bg-surface-700'
            )} />
            <div className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full font-medium',
              currentStep === 'results' || currentStep === 'passengers' || currentStep === 'summary' || currentStep === 'payment' || currentStep === 'confirmation'
                ? 'bg-brand-600 text-white'
                : 'bg-surface-100 dark:bg-surface-800 text-surface-400'
            )}>
              2
            </div>
            <div className={cn(
              'flex-1 h-1',
              currentStep === 'passengers' || currentStep === 'summary' || currentStep === 'payment' || currentStep === 'confirmation'
                ? 'bg-brand-600'
                : 'bg-surface-200 dark:bg-surface-700'
            )} />
            <div className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full font-medium',
              currentStep === 'passengers' || currentStep === 'summary' || currentStep === 'payment' || currentStep === 'confirmation'
                ? 'bg-brand-600 text-white'
                : 'bg-surface-100 dark:bg-surface-800 text-surface-400'
            )}>
              3
            </div>
            <div className={cn(
              'flex-1 h-1',
              currentStep === 'summary' || currentStep === 'payment' || currentStep === 'confirmation'
                ? 'bg-brand-600'
                : 'bg-surface-200 dark:bg-surface-700'
            )} />
            <div className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full font-medium',
              currentStep === 'summary' || currentStep === 'payment' || currentStep === 'confirmation'
                ? 'bg-brand-600 text-white'
                : 'bg-surface-100 dark:bg-surface-800 text-surface-400'
            )}>
              4
            </div>
            <div className={cn(
              'flex-1 h-1',
              currentStep === 'payment' || currentStep === 'confirmation'
                ? 'bg-brand-600'
                : 'bg-surface-200 dark:bg-surface-700'
            )} />
            <div className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full font-medium',
              currentStep === 'payment' || currentStep === 'confirmation'
                ? 'bg-brand-600 text-white'
                : 'bg-surface-100 dark:bg-surface-800 text-surface-400'
            )}>
              5
            </div>
          </div>
          <div className="flex items-center justify-between text-sm text-surface-500 dark:text-surface-400">
            <span className="w-10 text-center">Search</span>
            <span className="flex-1 text-center">Select Flight</span>
            <span className="flex-1 text-center">Passengers</span>
            <span className="flex-1 text-center">Summary</span>
            <span className="w-10 text-center">Pay</span>
          </div>
        </div>

        {/* Search Form */}
        <div className="max-w-4xl mx-auto">
          <Card className="p-6 lg:p-8">
            <div className="text-center mb-8">
              <h1 className="heading-2 mb-2">Search Flights</h1>
              <p className="body">Find the perfect flight for your journey</p>
            </div>

            <form onSubmit={handleSearch} className="space-y-6" noValidate>
              {/* Route Selection */}
              <div className="space-y-4">
                <h2 className="heading-4 flex items-center gap-2">
                  <Plane className="h-6 w-6 text-brand-600" aria-hidden="true" />
                  Route
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <AirportSelector
                    label="Departure"
                    value={params.origin}
                    onChange={(code) => setSearchParams({ ...params, origin: code })}
                    placeholder="Where from?"
                    required
                    showPopular
                    className="md:col-span-5"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchParams({
                      ...params,
                      origin: params.destination,
                      destination: params.origin,
                    })}
                    className="md:col-span-2 flex items-center justify-center h-full"
                    aria-label="Swap departure and destination"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-100 dark:bg-surface-800">
                      <ArrowRight className="h-5 w-5 text-surface-500" aria-hidden="true" />
                    </div>
                  </button>
                  <AirportSelector
                    label="Arrival"
                    value={params.destination}
                    onChange={(code) => setSearchParams({ ...params, destination: code })}
                    placeholder="Where to?"
                    required
                    excludeCode={params.origin}
                    showPopular
                    className="md:col-span-5"
                  />
                </div>

                {/* Quick Route Suggestions */}
                <div className="flex flex-wrap gap-2">
                  {['LOS', 'ABV', 'KAN', 'PHC', 'DLA'].map((code) => {
                    const airport = getAirportByCode(code);
                    if (!airport || code === params.origin) return null;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setSearchParams({ ...params, destination: code })}
                        className={cn(
                          'px-3 py-1.5 rounded-full text-sm transition-colors',
                          params.destination === code
                            ? 'bg-brand-600 text-white'
                            : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-brand-100 dark:hover:bg-brand-900'
                        )}
                      >
                        {airport.city} ({code})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dates */}
              <div className="space-y-4">
                <h2 className="heading-4 flex items-center gap-2">
                  <ChevronRight className="h-6 w-6 text-brand-600" aria-hidden="true" />
                  Travel Dates
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <DatePicker
                    label="Departure Date"
                    value={params.departureDate}
                    onChange={(date) => date && setSearchParams({ ...params, departureDate: date })}
                    required
                    minDate={new Date()}
                  />
                  <DatePicker
                    label="Return Date (Optional)"
                    value={params.returnDate}
                    onChange={(date) => setSearchParams({ ...params, returnDate: date, tripType: date ? 'return' : 'one-way' })}
                    minDate={params.departureDate ? new Date(params.departureDate) : new Date()}
                  />
                </div>
                {params.departureDate && (
                  <p className="text-sm text-surface-500 dark:text-surface-400">
                    Departing on {formatDate(params.departureDate, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                    {params.returnDate && `, returning on ${formatDate(params.returnDate, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}`}
                  </p>
                )}
              </div>

              {/* Passengers & Cabin */}
              <div className="space-y-4">
                <h2 className="heading-4 flex items-center gap-2">
                  <ChevronRight className="h-6 w-6 text-brand-600" aria-hidden="true" />
                  Passengers & Cabin
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <PassengerSelector
                    value={params.passengers}
                    onChange={(count) => setSearchParams({ ...params, passengers: count })}
                  />
                  <CabinClassSelector
                    value={params.cabinClass}
                    onChange={(cls) => setSearchParams({ ...params, cabinClass: cls })}
                  />
                </div>
              </div>

              {/* Search Button */}
              <Button type="submit" className="w-full py-4 text-lg" loading={isLoading}>
                <Plane className="h-5 w-5 mr-2" aria-hidden="true" />
                Search Flights
              </Button>

              {/* Demo Notice */}
              <div className="text-center text-sm text-surface-500 dark:text-surface-400 p-4 rounded-xl bg-surface-100 dark:bg-surface-800">
                <span className="font-medium">DEMO MODE</span> — Using sample schedule data for 9 December 2026. No real bookings will be made.
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="section"><div className="container-app"><div className="animate-pulse space-y-8"><div className="h-8 bg-surface-200 dark:bg-surface-700 rounded w-1/4"></div><div className="h-96 bg-surface-200 dark:bg-surface-700 rounded"></div></div></div></div>}>
      <BookPageContent />
    </Suspense>
  );
}