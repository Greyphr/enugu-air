/**
 * Book Flights Page - Step 2: Flight Results
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plane, Clock, MapPin, Filter, ChevronDown, ChevronUp, DollarSign, Clock as ClockIcon, ArrowUpDown } from 'lucide-react';
import { formatTime, formatDuration, formatCurrency, cn } from '@/lib/utils';
import { Button, Card, Badge, Select, Skeleton } from '@/components/ui';
import { FlightCard, FlightCardGroup } from '@/components/booking/FlightCard';
import { useBookingStore } from '@/lib/hooks/useBooking';

const SORT_OPTIONS = [
  { value: 'price', label: 'Cheapest First', icon: DollarSign },
  { value: 'departure', label: 'Earliest Departure', icon: ClockIcon },
  { value: 'duration', label: 'Shortest Duration', icon: ClockIcon },
];

const CABIN_LABELS: Record<string, string> = {
  economy: 'Economy',
  premium: 'Premium Economy',
  business: 'Business',
  first: 'First',
};

import type { FlightSearchParams } from '@/types';

export default function BookResultsPage() {
  const router = useRouter();
  const {
    searchParams,
    searchResults,
    selectedOffer,
    selectedFare,
    selectOffer,
    selectFare,
    setStep,
    currentStep,
  } = useBookingStore();

  // Ensure we have valid search params
  const params: FlightSearchParams = searchParams ?? {
    origin: 'ENU',
    destination: 'LOS',
    departureDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    passengers: { adults: 1, children: 0, infants: 0 },
    cabinClass: 'economy',
    tripType: 'one-way',
  };

  const [sortBy, setSortBy] = useState<'price' | 'departure' | 'duration'>('price');
  const [showFilters, setShowFilters] = useState(false);

  // Sort flights
  const sortedFlights = [...searchResults].sort((a, b) => {
    const fareA = a.fareOptions[0];
    const fareB = b.fareOptions[0];
    switch (sortBy) {
      case 'price':
        return fareA.price.total - fareB.price.total;
      case 'departure':
        return new Date(a.segments[0].departureTime).getTime() - new Date(b.segments[0].departureTime).getTime();
      case 'duration':
        return a.totalDuration - b.totalDuration;
    }
  });

  // Group by date
  const groupedFlights = sortedFlights.reduce((groups, flight) => {
    const date = flight.segments[0].departureTime.split('T')[0];
    if (!groups[date]) groups[date] = [];
    groups[date].push(flight);
    return groups;
  }, {} as Record<string, typeof sortedFlights>);

  const formatGroupTitle = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (dateStr === today.toISOString().split('T')[0]) return 'Today';
    if (dateStr === tomorrow.toISOString().split('T')[0]) return 'Tomorrow';
    return date.toLocaleDateString('en-NG', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  if (searchResults.length === 0) {
    return (
      <div className="section">
        <div className="container-app">
          <Card className="p-12 text-center max-w-md mx-auto">
            <Plane className="h-16 w-16 text-surface-300 dark:text-surface-600 mx-auto mb-6" aria-hidden="true" />
            <h2 className="heading-2 mb-2">No Flights Found</h2>
            <p className="text-surface-600 dark:text-surface-400 mb-6">
              We couldn't find any flights matching your criteria. Try adjusting your search.
            </p>
            <Button variant="outline" onClick={() => router.back()}>
              Back to Search
            </Button>
          </Card>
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
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-600 text-white">
              2
            </div>
            <div className="flex-1 h-1 bg-surface-200 dark:bg-surface-700" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-surface-100 dark:bg-surface-800 text-surface-400">
              3
            </div>
          </div>
          <div className="flex items-center justify-between text-sm text-surface-500 dark:text-surface-400">
            <span className="w-10 text-center">Search</span>
            <span className="flex-1 text-center font-medium text-brand-600">Select Flight</span>
            <span className="flex-1 text-center">Passengers</span>
            <span className="w-10 text-center">Summary</span>
          </div>
        </div>

        {/* Route Summary */}
        <Card className="p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                <Plane className="h-5 w-5 text-brand-600" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-surface-900 dark:text-surface-50">
                  {params.origin} → {params.destination}
                </p>
                <p className="text-sm text-surface-500 dark:text-surface-400">
                  {params.departureDate && new Date(params.departureDate).toLocaleDateString('en-NG', { weekday: 'long', day: 'numeric', month: 'long' })}
                  {params.returnDate && ` · Return: ${new Date(params.returnDate).toLocaleDateString('en-NG', { weekday: 'long', day: 'numeric', month: 'long' })}`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="primary">{searchResults.length} flights found</Badge>
              <Badge variant="neutral">{params.passengers.adults} Adult{params.passengers.adults !== 1 ? 's' : ''}</Badge>
              <Badge variant="neutral">{CABIN_LABELS[params.cabinClass]}</Badge>
            </div>
          </div>
        </Card>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'price' | 'departure' | 'duration')}
              options={SORT_OPTIONS.map(o => ({ value: o.value, label: o.label }))}
              className="w-48"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2"
            >
              <Filter className="h-4 w-4" aria-hidden="true" />
              Filters
              {showFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <Card className="p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="label">Stops</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="checkbox" />
                    <span className="text-sm">Direct only</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="checkbox" />
                    <span className="text-sm">1 stop</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="checkbox" />
                    <span className="text-sm">2+ stops</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="label">Departure Time</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="checkbox" />
                    <span className="text-sm">Morning (6am - 12pm)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="checkbox" />
                    <span className="text-sm">Afternoon (12pm - 6pm)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="checkbox" />
                    <span className="text-sm">Evening (6pm - 12am)</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="label">Airlines</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="checkbox" checked disabled />
                    <span className="text-sm">Enugu Air</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="label">Price Range</label>
                <div className="space-y-2">
                  <input type="range" min="0" max="500000" className="w-full" />
                  <p className="text-sm text-surface-500">Up to ₦500,000</p>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Flight Results */}
        <div className="space-y-8" role="list">
          {Object.entries(groupedFlights).map(([date, flights]) => (
            <FlightCardGroup
              key={date}
              title={formatGroupTitle(date)}
              flights={flights}
              selectedFareCode={selectedFare?.code}
              onSelect={(flight, fare) => {
                selectOffer(flight);
                selectFare(fare);
              }}
            />
          ))}
        </div>

        {/* Demo Notice */}
        <div className="mt-8 text-center text-sm text-surface-500 dark:text-surface-400 p-4 rounded-xl bg-surface-100 dark:bg-surface-800">
          <span className="font-medium">DEMO MODE</span> — Select a flight to continue. No real booking will be created.
        </div>
      </div>
    </div>
  );
}