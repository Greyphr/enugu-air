/**
 * Home Page
 */

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plane, MapPin, Clock, Shield, Star, TrendingUp, ArrowRight, CheckCircle, Calendar, Luggage, Wifi, Coffee, Armchair } from 'lucide-react';
import { airports, popularDestinations, getAirportByCode } from '@/lib/mock-data/airports';
import { mockFlights } from '@/lib/mock-data/flights';
import { formatTime, formatDuration, formatDate, cn } from '@/lib/utils';
import { Button, Card, Badge, Skeleton } from '@/components/ui';
import { AirportSelector, DatePicker, PassengerSelector, CabinClassSelector } from '@/components/booking';
import { useBookingStore } from '@/lib/hooks/useBooking';
import { useFlightSearch } from '@/lib/hooks/useQueries';
import type { FlightSearchParams } from '@/types';

const features = [
  { icon: Shield, title: 'Secure Booking', description: 'PCI DSS compliant payment processing with 256-bit encryption' },
  { icon: Calendar, title: 'Flexible Changes', description: 'Modify or cancel your booking online with ease' },
  { icon: Luggage, title: 'Generous Baggage', description: 'Up to 23kg checked baggage included on most fares' },
  { icon: Wifi, title: 'In-flight WiFi', description: 'Stay connected with high-speed internet on select flights' },
  { icon: Coffee, title: 'Complimentary Meals', description: 'Enjoy meals and refreshments on all flights' },
  { icon: Armchair, title: 'Comfortable Seating', description: 'Ergonomic seats with adjustable headrests' },
];

const popularRoutes = [
  { from: 'ENU', to: 'LOS', label: 'Enugu → Lagos', frequency: '7 daily' },
  { from: 'ENU', to: 'ABV', label: 'Enugu → Abuja', frequency: '5 daily' },
  { from: 'ENU', to: 'PHC', label: 'Enugu → Port Harcourt', frequency: '3 daily' },
  { from: 'ENU', to: 'KAN', label: 'Enugu → Kano', frequency: '2 daily' },
  { from: 'ENU', to: 'DLA', label: 'Enugu → Douala', frequency: '2 weekly' },
];

export default function HomePage() {
  const {
    searchParams,
    setSearchParams,
    searchResults,
    setSearchResults,
    currentStep,
    setStep,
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

  const { data: searchData, isLoading } = useFlightSearch(params);

  // Update search results when data arrives
  if (searchData) {
    setSearchResults(searchData.offers);
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('results');
  };

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-surface-50 dark:from-brand-900/20 dark:to-surface-950 py-20 lg:py-32">
        <div className="container-app">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 text-sm font-medium mb-6">
              <Star className="h-4 w-4" aria-hidden="true" />
              <span>Now flying to Douala, Cameroon</span>
            </div>
            <h1 className="heading-1 mb-6 text-balance">
              Fly with Confidence.<br />
              <span className="text-brand-600 dark:text-brand-400">Choose Enugu Air.</span>
            </h1>
            <p className="body-lg mb-8 max-w-2xl mx-auto">
              Experience Nigerian hospitality at 35,000 feet. Book domestic and international flights with ease, manage your trips, and enjoy a seamless travel experience.
            </p>

            {/* Flight Search Widget */}
            <Card className="p-6 lg:p-8 max-w-4xl mx-auto">
              <form onSubmit={handleSearch} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <AirportSelector
                    label="From"
                    value={params.origin}
                    onChange={(code) => setSearchParams({ ...params, origin: code })}
                    placeholder="Departure"
                    required
                    showPopular
                  />
                  <button
                    type="button"
                    onClick={() => setSearchParams({
                      ...params,
                      origin: params.destination,
                      destination: params.origin,
                    })}
                    className="flex items-center justify-center h-full p-4 rounded-xl bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors"
                    aria-label="Swap departure and destination"
                  >
                    <ArrowRight className="h-6 w-6 text-surface-500 rotate-90" aria-hidden="true" />
                  </button>
                  <AirportSelector
                    label="To"
                    value={params.destination}
                    onChange={(code) => setSearchParams({ ...params, destination: code })}
                    placeholder="Arrival"
                    required
                    excludeCode={params.origin}
                    showPopular
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <DatePicker
                    label="Departure"
                    value={params.departureDate}
                    onChange={(date) => date && setSearchParams({ ...params, departureDate: date })}
                    required
                    minDate={new Date()}
                  />
                  <DatePicker
                    label="Return (Optional)"
                    value={params.returnDate}
                    onChange={(date) => setSearchParams({ ...params, returnDate: date, tripType: date ? 'return' : 'one-way' })}
                    minDate={params.departureDate ? new Date(params.departureDate) : new Date()}
                  />
                  <PassengerSelector
                    value={params.passengers}
                    onChange={(count) => setSearchParams({ ...params, passengers: count })}
                  />
                  <CabinClassSelector
                    value={params.cabinClass}
                    onChange={(cls) => setSearchParams({ ...params, cabinClass: cls })}
                  />
                </div>

                <Button type="submit" className="w-full lg:w-auto py-4 text-lg" loading={isLoading}>
                  <Plane className="h-5 w-5 mr-2" aria-hidden="true" />
                  Search Flights
                </Button>
              </form>
            </Card>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface-50 to-transparent dark:from-surface-950" aria-hidden="true" />
      </section>

      {/* Features */}
      <section className="section bg-surface-100 dark:bg-surface-900">
        <div className="container-app">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Why Choose Enugu Air?</h2>
            <p className="body-lg max-w-2xl mx-auto">We're committed to making your journey comfortable, safe, and memorable.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-card-hover transition-shadow">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30 mb-4">
                  <feature.icon className="h-6 w-6 text-brand-600" aria-hidden="true" />
                </div>
                <h3 className="heading-4 mb-2">{feature.title}</h3>
                <p className="text-surface-600 dark:text-surface-400">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="section">
        <div className="container-app">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="heading-2 mb-2">Popular Routes</h2>
              <p className="body">Fly from our Enugu hub to major Nigerian cities and international destinations.</p>
            </div>
            <Link href="/book" className="hidden md:block">
              <Button variant="outline">View All Routes</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularRoutes.map((route) => {
              const fromAirport = getAirportByCode(route.from);
              const toAirport = getAirportByCode(route.to);
              const flights = mockFlights.filter(f => f.segments[0].origin.code === route.from && f.segments[0].destination.code === route.to);
              const cheapest = flights.length > 0 ? Math.min(...flights.flatMap(f => f.fareOptions.map(fo => fo.price.total))) : 0;

              return (
                <Link key={`${route.from}-${route.to}`} href={`/book?from=${route.from}&to=${route.to}`} className="card p-6 hover:shadow-card-hover transition-all group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                      <Plane className="h-6 w-6 text-brand-600 group-hover:text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-surface-900 dark:text-surface-50 group-hover:text-brand-600 transition-colors">{route.label}</h3>
                      <p className="text-sm text-surface-500 dark:text-surface-400">{route.frequency}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-surface-500 dark:text-surface-400">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      <span>{fromAirport?.city} → {toAirport?.city}</span>
                    </div>
                    {cheapest > 0 && (
                      <span className="font-bold text-brand-600 dark:text-brand-400">From ₦{cheapest.toLocaleString()}</span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Demo Flights for Today */}
      <section className="section bg-surface-100 dark:bg-surface-900">
        <div className="container-app">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="heading-2 mb-2">Today's Flights from Enugu</h2>
              <p className="body">Wednesday, 9 December 2026 — <span className="font-medium">DEMO SCHEDULE</span></p>
            </div>
            <Link href="/book">
              <Button variant="outline">Book a Flight</Button>
            </Link>
          </div>

          <div className="space-y-4" role="list">
            {mockFlights.slice(0, 5).map((flight) => {
              const segment = flight.segments[0];
              const cheapestFare = [...flight.fareOptions].sort((a, b) => a.price.total - b.price.total)[0];
              return (
                <div key={flight.id} className="card p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4" role="listitem">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                      <Plane className="h-6 w-6 text-brand-600" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-surface-900 dark:text-surface-50">Enugu Air {segment.flightNumber}</p>
                      <p className="text-sm text-surface-500 dark:text-surface-400">
                        {segment.origin.city} → {segment.destination.city} · {formatDuration(segment.duration)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="text-center">
                      <p className="text-lg font-bold text-surface-900 dark:text-surface-50">{formatTime(segment.departureTime)}</p>
                      <p className="text-xs text-surface-500">{segment.origin.code}</p>
                    </div>
                    <div className="flex items-center gap-2 text-surface-500">
                      <span className="h-px w-16 bg-surface-200 dark:bg-surface-700" />
                      <Plane className="h-4 w-4 rotate-90" />
                      <span className="h-px w-16 bg-surface-200 dark:bg-surface-700" />
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-surface-900 dark:text-surface-50">{formatTime(segment.arrivalTime)}</p>
                      <p className="text-xs text-surface-500">{segment.destination.code}</p>
                    </div>
                    <Badge variant="success" size="sm">Direct</Badge>
                    <div className="text-right ml-auto">
                      <p className="font-bold text-brand-600 dark:text-brand-400">From ₦{cheapestFare.price.total.toLocaleString()}</p>
                      <p className="text-xs text-surface-500">{CABIN_LABELS[cheapestFare.cabinClass]}</p>
                    </div>
                    <Link href={`/book?from=${segment.origin.code}&to=${segment.destination.code}`}>
                      <Button size="sm">Select</Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-app">
          <Card className="p-8 lg:p-12 text-center bg-gradient-to-r from-brand-600 to-brand-700">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Fly?</h2>
              <p className="text-brand-100 mb-8 text-lg">Book your next journey with Enugu Air and experience the difference.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/book">
                  <Button size="lg" className="w-full sm:w-auto bg-white text-brand-600 hover:bg-brand-50 px-8 py-4">
                    Book a Flight
                  </Button>
                </Link>
                <Link href="/flight-status">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10 px-8 py-4">
                    Check Flight Status
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}

// Need to import CABIN_LABELS
const CABIN_LABELS: Record<string, string> = {
  economy: 'Economy',
  premium: 'Premium Economy',
  business: 'Business',
  first: 'First',
};