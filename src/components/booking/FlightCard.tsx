/**
 * Flight Card Component
 * Displays flight options in search results
 */

'use client';

import { type ReactNode } from 'react';
import { Plane, Clock, MapPin, ChevronRight, Shield, Tag, Luggage } from 'lucide-react';
import { cn, formatTime, formatDuration, formatCurrency } from '@/lib/utils';
import { Button, Badge } from '@/components/ui';
import type { FlightOffer, FareOption, CabinClass } from '@/types';

interface FlightCardProps {
  flight: FlightOffer;
  selectedFareCode?: string;
  onSelect: (flight: FlightOffer, fare: FareOption) => void;
  currency?: string;
  className?: string;
  role?: string;
}

const CABIN_LABELS: Record<CabinClass, string> = {
  economy: 'Economy',
  premium: 'Premium Economy',
  business: 'Business',
  first: 'First',
};

const CABIN_COLORS: Record<CabinClass, string> = {
  economy: 'bg-surface-100 text-surface-700 dark:bg-surface-800 dark:text-surface-300',
  premium: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  business: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  first: 'bg-accent-100 text-accent-800 dark:bg-accent-900 dark:text-accent-200',
};

export function FlightCard({ flight, selectedFareCode, onSelect, currency = 'NGN', className, role }: FlightCardProps) {
  const segment = flight.segments[0];
  const isReturn = flight.segments.length > 1 && flight.segments[1];

  const departureTime = formatTime(segment.departureTime);
  const arrivalTime = formatTime(segment.arrivalTime);
  const duration = formatDuration(segment.duration);

  // Get the cheapest fare for display
  const cheapestFare = [...flight.fareOptions].sort((a, b) => a.price.total - b.price.total)[0];
  const selectedFare = flight.fareOptions.find((f) => f.code === selectedFareCode);

  const displayFare = selectedFare || cheapestFare;

  return (
    <article
      role={role}
      className={cn(
        'card p-6 relative overflow-hidden transition-all duration-200',
        selectedFareCode && 'ring-2 ring-brand-500',
        className
      )}
    >
      {/* Selected indicator */}
      {selectedFareCode && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-brand-600" aria-hidden="true" />
      )}

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        {/* Airline & Flight Info */}
        <div className="flex items-start gap-4 flex-1 min-w-0">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30 flex-shrink-0">
            <Plane className="h-6 w-6 text-brand-600 dark:text-brand-400" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-surface-900 dark:text-surface-50">
                Enugu Air {segment.flightNumber}
              </span>
              <Badge variant="neutral" size="sm">
                Operated by Enugu Air
              </Badge>
              {flight.isDirect && (
                <Badge variant="success" size="sm">
                  Direct
                </Badge>
              )}
              {!flight.isDirect && flight.segments.length > 1 && (
                <Badge variant="warning" size="sm">
                  {flight.segments.length - 1} stop{flight.segments.length > 2 ? 's' : ''}
                </Badge>
              )}
            </div>
            <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
              {segment.aircraft || 'Embraer E195-E2'} · {duration}
            </p>
          </div>
        </div>

        {/* Route & Times */}
        <div className="flex-1 md:w-1/2 flex flex-col items-center md:items-start gap-4">
          <div className="w-full flex items-center justify-center md:justify-between gap-4">
            {/* Departure */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <p className="text-2xl font-bold text-surface-900 dark:text-surface-50 tabular-nums">
                {departureTime}
              </p>
              <p className="text-sm text-surface-600 dark:text-surface-400">
                {segment.origin.code} · {segment.origin.city}
              </p>
            </div>

            {/* Flight Path */}
            <div className="flex-1 flex items-center justify-center relative">
              <div className="flex w-full items-center">
                <div className="flex-1 h-px bg-surface-200 dark:bg-surface-700" />
                <div className="relative flex h-8 w-8 items-center justify-center">
                  <div className="absolute h-2 w-2 rounded-full bg-brand-600" aria-hidden="true" />
                  <Plane className="h-4 w-4 text-brand-600 rotate-90" aria-hidden="true" />
                </div>
                <div className="flex-1 h-px bg-surface-200 dark:bg-surface-700" />
              </div>
              <p className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs text-surface-500 whitespace-nowrap">
                {duration}
              </p>
            </div>

            {/* Arrival */}
            <div className="flex flex-col items-center md:items-end text-center md:text-right">
              <p className="text-2xl font-bold text-surface-900 dark:text-surface-50 tabular-nums">
                {arrivalTime}
              </p>
              <p className="text-sm text-surface-600 dark:text-surface-400">
                {segment.destination.code} · {segment.destination.city}
              </p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="w-full flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-surface-500 dark:text-surface-400">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {flight.segments.map((s) => s.origin.code).join(' → ')}
            </span>
            {flight.amenities && flight.amenities.length > 0 && (
              <span className="flex items-center gap-1">
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                {flight.amenities.slice(0, 2).join(', ')}
              </span>
            )}
          </div>
        </div>

        {/* Fare Options */}
        <div className="w-full md:w-48 flex-shrink-0">
          <div className="space-y-2">
            {flight.fareOptions.slice(0, 3).map((fare) => {
              const isSelected = fare.code === selectedFareCode;
              return (
                <button
                  key={fare.code}
                  type="button"
                  onClick={() => onSelect(flight, fare)}
                  className={cn(
                    'w-full p-3 rounded-xl text-left transition-all duration-200 border-2',
                    isSelected
                      ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30'
                      : 'border-border hover:border-brand-300 dark:hover:border-brand-700'
                  )}
                  aria-pressed={isSelected}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span
                        className={cn(
                          'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
                          CABIN_COLORS[fare.cabinClass]
                        )}
                      >
                        {CABIN_LABELS[fare.cabinClass]}
                      </span>
                      {fare.availability <= 3 && (
                        <span className="ml-2 text-xs text-status-warning font-medium">
                          Only {fare.availability} left
                        </span>
                      )}
                    </div>
                    <span className="font-bold text-surface-900 dark:text-surface-50 tabular-nums">
                      {formatCurrency(fare.price.total, currency)}
                    </span>
                  </div>
                  <p className="text-xs text-surface-500 dark:text-surface-400 mt-1">
                    {fare.price.baseFare !== fare.price.total
                      ? `From ${formatCurrency(fare.price.baseFare, currency)}`
                      : ''}
                  </p>
                </button>
              );
            })}

            {flight.fareOptions.length > 3 && (
              <Button variant="ghost" size="sm" className="w-full justify-center">
                View all {flight.fareOptions.length} fares
              </Button>
            )}
          </div>

          {/* Baggage Info */}
          <div className="mt-4 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50">
            <div className="flex items-center gap-2 text-sm text-surface-600 dark:text-surface-400 mb-2">
              <Luggage className="h-4 w-4" aria-hidden="true" />
              <span className="font-medium">Baggage included</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-1">
                <span className="text-surface-500">Carry-on:</span>
                <span className="font-medium text-surface-900 dark:text-surface-50">
                  {displayFare.price.total > 0 ? `${flight.baggageAllowance.carryOn.count} × ${flight.baggageAllowance.carryOn.weightKg}kg` : '—'}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-surface-500">Checked:</span>
                <span className="font-medium text-surface-900 dark:text-surface-50">
                  {flight.baggageAllowance.checked.map((b) => `${b.count} × ${b.weightKg}kg`).join(' + ')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Return flight info if applicable */}
      {isReturn && (
        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-sm font-medium text-surface-600 dark:text-surface-400 mb-3">Return Flight</p>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-100 dark:bg-surface-800">
                <Plane className="h-5 w-5 text-surface-500" aria-hidden="true" />
              </div>
              <div>
                <p className="font-medium text-surface-900 dark:text-surface-50">
                  Enugu Air {isReturn.flightNumber}
                </p>
                <p className="text-sm text-surface-500 dark:text-surface-400">
                  {isReturn.origin.city} → {isReturn.destination.city} · {formatDuration(isReturn.duration)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-surface-500 dark:text-surface-400">
              <span>{formatTime(isReturn.departureTime)} – {formatTime(isReturn.arrivalTime)}</span>
              <Badge variant="neutral" size="sm">
                {CABIN_LABELS[displayFare.cabinClass]}
              </Badge>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

// FlightCardGroup for grouping flights by date/time
export function FlightCardGroup({
  title,
  flights,
  selectedFareCode,
  onSelect,
  currency = 'NGN',
}: {
  title: string;
  flights: FlightOffer[];
  selectedFareCode?: string;
  onSelect: (flight: FlightOffer, fare: FareOption) => void;
  currency?: string;
}) {
  return (
    <section className="space-y-4" aria-labelledby={title.toLowerCase().replace(/\s+/g, '-')}>
      <h2 id={title.toLowerCase().replace(/\s+/g, '-')} className="heading-4">
        {title}
      </h2>
      <div className="space-y-4" role="list">
        {flights.map((flight) => (
          <FlightCard
            key={flight.id}
            flight={flight}
            selectedFareCode={selectedFareCode}
            onSelect={onSelect}
            currency={currency}
            role="listitem"
          />
        ))}
      </div>
    </section>
  );
}