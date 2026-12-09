/**
 * Fare Summary Component
 * Displays booking summary with price breakdown
 */

'use client';

import { type ReactNode } from 'react';
import { Plane, MapPin, Clock, Calendar, Luggage, User, Shield, CreditCard, ChevronDown, ChevronUp, Tag } from 'lucide-react';
import { cn, formatCurrency, formatDate, formatTime, formatDuration } from '@/lib/utils';
import { Button, Badge, Card } from '@/components/ui';
import type { FlightOffer, FareOption, Passenger, CabinClass } from '@/types';

interface FareSummaryProps {
  flight: FlightOffer;
  fare: FareOption;
  passengers: Passenger[];
  contact: { email: string; phone: string } | null;
  optionalServices: string[];
  currency?: string;
  onProceed: () => void;
  onBack: () => void;
  isLoading?: boolean;
}

const CABIN_LABELS: Record<CabinClass, string> = {
  economy: 'Economy',
  premium: 'Premium Economy',
  business: 'Business',
  first: 'First',
};

const SERVICE_LABELS: Record<string, { name: string; price: number }> = {
  EXTRA_BAG: { name: 'Extra Baggage (23kg)', price: 15000 },
  SEAT_SEL: { name: 'Preferred Seat Selection', price: 5000 },
  WIFI: { name: 'In-flight WiFi (Full Flight)', price: 8000 },
};

export function FareSummary({
  flight,
  fare,
  passengers,
  contact,
  optionalServices,
  currency = 'NGN',
  onProceed,
  onBack,
  isLoading = false,
}: FareSummaryProps) {
  const segment = flight.segments[0];
  const isReturn = flight.segments.length > 1 && flight.segments[1];

  // Calculate totals
  const baseTotal = fare.price.baseFare * passengers.length;
  const taxesTotal = fare.price.taxes * passengers.length;
  const feesTotal = fare.price.fees * passengers.length;
  const servicesTotal = optionalServices.reduce((sum, code) => sum + (SERVICE_LABELS[code]?.price || 0), 0) * passengers.length;
  const grandTotal = baseTotal + taxesTotal + feesTotal + servicesTotal;

  const [showBreakdown, setShowBreakdown] = useState(true);

  return (
    <div className="space-y-6">
      {/* Flight Summary */}
      <Card className="p-6">
        <h2 className="heading-4 mb-6 flex items-center gap-2">
          <Plane className="h-6 w-6 text-brand-600" aria-hidden="true" />
          Flight Summary
        </h2>

        {/* Outbound */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                <Plane className="h-6 w-6 text-brand-600" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-surface-900 dark:text-surface-50">
                  Enugu Air {segment.flightNumber}
                </p>
                <p className="text-sm text-surface-500 dark:text-surface-400">
                  {CABIN_LABELS[fare.cabinClass]} · {segment.aircraft || 'Embraer E195-E2'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-center md:text-left flex-1">
              <div>
                <p className="text-2xl font-bold text-surface-900 dark:text-surface-50 tabular-nums">
                  {formatTime(segment.departureTime)}
                </p>
                <p className="text-sm text-surface-600 dark:text-surface-400">
                  {segment.origin.code} · {segment.origin.city}
                </p>
              </div>
              <div className="flex items-center justify-center gap-4 flex-1">
                <div className="flex-1 h-px bg-surface-200 dark:bg-surface-700" />
                <span className="text-sm text-surface-500 whitespace-nowrap">{formatDuration(segment.duration)}</span>
                <div className="flex-1 h-px bg-surface-200 dark:bg-surface-700" />
              </div>
              <div>
                <p className="text-2xl font-bold text-surface-900 dark:text-surface-50 tabular-nums">
                  {formatTime(segment.arrivalTime)}
                </p>
                <p className="text-sm text-surface-600 dark:text-surface-400">
                  {segment.destination.code} · {segment.destination.city}
                </p>
              </div>
            </div>
            <div className="text-right md:text-left">
              <p className="text-sm text-surface-600 dark:text-surface-400">
                {formatDate(segment.departureTime, { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
            </div>
          </div>

          {/* Return */}
          {isReturn && (
            <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-border">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-100 dark:bg-surface-800">
                <Plane className="h-5 w-5 text-surface-500" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-surface-900 dark:text-surface-50">
                  Return: Enugu Air {isReturn.flightNumber}
                </p>
                <p className="text-sm text-surface-500 dark:text-surface-400">
                  {isReturn.origin.city} → {isReturn.destination.city} · {formatDate(isReturn.departureTime, { weekday: 'short', day: 'numeric', month: 'short' })} · {formatTime(isReturn.departureTime)} – {formatTime(isReturn.arrivalTime)}
                </p>
              </div>
              <Badge variant={CABIN_LABELS[fare.cabinClass] === 'Economy' ? 'neutral' : 'primary'} size="sm">
                {CABIN_LABELS[fare.cabinClass]}
              </Badge>
            </div>
          )}
        </div>
      </Card>

      {/* Passengers */}
      <Card className="p-6">
        <h2 className="heading-4 mb-4 flex items-center gap-2">
          <User className="h-6 w-6 text-brand-600" aria-hidden="true" />
          Passengers ({passengers.length})
        </h2>
        <div className="space-y-2">
          {passengers.map((p, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                  <User className="h-4 w-4 text-brand-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium text-surface-900 dark:text-surface-50">
                    {p.title} {p.firstName} {p.lastName}
                  </p>
                  <p className="text-xs text-surface-500 dark:text-surface-400">
                    {p.documentType ? `${p.documentType.toUpperCase()}: ${p.documentNumber}` : 'No document added'}
                  </p>
                </div>
              </div>
              {p.isLeadPassenger && (
                <Badge variant="primary" size="sm">Lead Passenger</Badge>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Contact */}
      {contact && (
        <Card className="p-6">
          <h2 className="heading-4 mb-4 flex items-center gap-2">
            <Shield className="h-6 w-6 text-brand-600" aria-hidden="true" />
            Contact Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                <Mail className="h-4 w-4 text-brand-600" aria-hidden="true" />
              </div>
              <p className="text-surface-900 dark:text-surface-50">{contact.email}</p>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
              </div>
              <p className="text-surface-900 dark:text-surface-50">{contact.phone}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Optional Services */}
      {optionalServices.length > 0 && (
        <Card className="p-6">
          <h2 className="heading-4 mb-4 flex items-center gap-2">
            <Tag className="h-6 w-6 text-brand-600" aria-hidden="true" />
            Additional Services
          </h2>
          <div className="space-y-2">
            {optionalServices.map((code) => {
              const service = SERVICE_LABELS[code];
              if (!service) return null;
              return (
                <div key={code} className="flex items-center justify-between p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
                  <span className="text-surface-900 dark:text-surface-50">{service.name}</span>
                  <span className="font-medium text-surface-900 dark:text-surface-50">
                    {formatCurrency(service.price * passengers.length, currency)}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Price Breakdown */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="heading-4 flex items-center gap-2">
            <CreditCard className="h-6 w-6 text-brand-600" aria-hidden="true" />
            Price Breakdown
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowBreakdown(!showBreakdown)}
            aria-expanded={showBreakdown}
          >
            {showBreakdown ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
        </div>

        <div className={cn('space-y-3', !showBreakdown && 'hidden')}>
          <div className="flex justify-between text-surface-600 dark:text-surface-400">
            <span>Base Fare × {passengers.length}</span>
            <span className="font-medium text-surface-900 dark:text-surface-50">
              {formatCurrency(baseTotal, currency)}
            </span>
          </div>
          <div className="flex justify-between text-surface-600 dark:text-surface-400">
            <span>Taxes × {passengers.length}</span>
            <span className="font-medium text-surface-900 dark:text-surface-50">
              {formatCurrency(taxesTotal, currency)}
            </span>
          </div>
          <div className="flex justify-between text-surface-600 dark:text-surface-400">
            <span>Fees × {passengers.length}</span>
            <span className="font-medium text-surface-900 dark:text-surface-50">
              {formatCurrency(feesTotal, currency)}
            </span>
          </div>
          {servicesTotal > 0 && (
            <div className="flex justify-between text-surface-600 dark:text-surface-400 border-t border-border pt-3">
              <span>Additional Services × {passengers.length}</span>
              <span className="font-medium text-surface-900 dark:text-surface-50">
                {formatCurrency(servicesTotal, currency)}
              </span>
            </div>
          )}
        </div>

        <div className="border-t border-border pt-4 mt-4">
          <div className="flex justify-between items-baseline">
            <span className="text-lg font-semibold text-surface-900 dark:text-surface-50">Total</span>
            <span className="text-2xl font-bold text-brand-600 dark:text-brand-400 tabular-nums">
              {formatCurrency(grandTotal, currency)}
            </span>
          </div>
          <p className="text-xs text-surface-500 dark:text-surface-400 mt-1">
            All prices in {currency}. Taxes and fees are government-mandated.
          </p>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t border-border">
        <Button variant="secondary" onClick={onBack} className="flex-1">
          Back
        </Button>
        <Button onClick={onProceed} loading={isLoading} className="flex-1">
          Continue to Payment
        </Button>
      </div>
    </div>
  );
}

// Need to import useState and icons
import { useState } from 'react';
import { Mail, Phone } from 'lucide-react';