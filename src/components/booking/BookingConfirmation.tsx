/**
 * Booking Confirmation Component
 * Displays successful booking details
 */

'use client';

import { CheckCircle, Plane, Calendar, MapPin, Clock, User, CreditCard, Download, Share2, Mail, Phone } from 'lucide-react';
import { cn, formatCurrency, formatDate, formatTime, formatDuration } from '@/lib/utils';
import { Button, Badge, Card } from '@/components/ui';
import type { BookingResponse, Passenger, CabinClass } from '@/types';

const CABIN_LABELS: Record<CabinClass, string> = {
  economy: 'Economy',
  premium: 'Premium Economy',
  business: 'Business',
  first: 'First',
};

interface BookingConfirmationProps {
  booking: BookingResponse;
  onNewBooking: () => void;
  onViewTrips: () => void;
}

export function BookingConfirmation({ booking, onNewBooking, onViewTrips }: BookingConfirmationProps) {
  const segment = booking.flights[0];
  const isReturn = booking.flights.length > 1 && booking.flights[1];

  const handleDownload = () => {
    // In real app, generate PDF
    alert('PDF download would be implemented here');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Enugu Air Booking Confirmation - ${booking.bookingReference}`,
        text: `Your booking ${booking.bookingReference} is confirmed!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Booking link copied to clipboard');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Success Header */}
      <div className="text-center py-8">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" aria-hidden="true" />
        </div>
        <h1 className="heading-1 mb-2">Booking Confirmed!</h1>
        <p className="text-lg text-surface-600 dark:text-surface-400">
          Your flight has been booked successfully.
        </p>
      </div>

      {/* Booking Reference */}
      <Card className="p-6 bg-brand-50 dark:bg-brand-900/30 border-brand-200 dark:border-brand-800">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-brand-700 dark:text-brand-300 uppercase tracking-wider">
              Booking Reference (PNR)
            </p>
            <p className="text-3xl font-bold text-brand-900 dark:text-brand-100 tabular-nums font-mono">
              {booking.pnr}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="success" size="lg">
              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
            </Badge>
          </div>
        </div>
      </Card>

      {/* Flight Details */}
      <Card className="p-6">
        <h2 className="heading-4 mb-6 flex items-center gap-2">
          <Plane className="h-6 w-6 text-brand-600" aria-hidden="true" />
          Flight Details
        </h2>

        {/* Outbound */}
        <div className="space-y-4 mb-6">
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
                  {CABIN_LABELS[segment.cabinClass]} · {segment.aircraft || 'Embraer E195-E2'}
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
                <span className="text-sm text-surface-500 whitespace-nowrap">{segment.duration ? formatDuration(segment.duration) : '—'}</span>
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
                {formatDate(segment.departureTime, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
              <p className="text-xs text-surface-500">Gate: {segment.gate || '—'} · Seat: {segment.seat || '—'}</p>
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
              <Badge variant={CABIN_LABELS[isReturn.cabinClass] === 'Economy' ? 'neutral' : 'primary'} size="sm">
                {CABIN_LABELS[isReturn.cabinClass]}
              </Badge>
            </div>
          )}
        </div>
      </Card>

      {/* Passengers */}
      <Card className="p-6">
        <h2 className="heading-4 mb-4 flex items-center gap-2">
          <User className="h-6 w-6 text-brand-600" aria-hidden="true" />
          Passengers
        </h2>
        <div className="space-y-2">
          {booking.passengers.map((p, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                  <User className="h-4 w-4 text-brand-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium text-surface-900 dark:text-surface-50">{p.name}</p>
                  <p className="text-xs text-surface-500 dark:text-surface-400">
                    {booking.flights[0]?.baggage ? `${booking.flights[0].baggage.carryOn.count} carry-on, ${booking.flights[0].baggage.checked[0]?.count} checked` : ''}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Payment Info */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="heading-4 mb-4 flex items-center gap-2">
              <CreditCard className="h-6 w-6 text-brand-600" aria-hidden="true" />
              Payment
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-surface-600 dark:text-surface-400">Method</span>
                <span className="font-medium capitalize">{booking.payment.method}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-600 dark:text-surface-400">Status</span>
                <Badge variant={booking.payment.status === 'completed' ? 'success' : 'neutral'}>
                  {booking.payment.status}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-600 dark:text-surface-400">Transaction ID</span>
                <span className="font-mono text-sm">{booking.payment.transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-600 dark:text-surface-400">Paid</span>
                <span className="font-medium">{formatDate(booking.payment.paidAt || booking.issuedAt)}</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="heading-4 mb-4 flex items-center gap-2">
              <CreditCard className="h-6 w-6 text-brand-600" aria-hidden="true" />
              Price Summary
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-surface-600 dark:text-surface-400">Base Fare</span>
                <span className="font-medium">{formatCurrency(booking.totalPrice.baseFare)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-600 dark:text-surface-400">Taxes</span>
                <span className="font-medium">{formatCurrency(booking.totalPrice.taxes)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-600 dark:text-surface-400">Fees</span>
                <span className="font-medium">{formatCurrency(booking.totalPrice.fees)}</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="font-semibold text-surface-900 dark:text-surface-50">Total</span>
                <span className="font-bold text-brand-600 dark:text-brand-400 text-lg">{formatCurrency(booking.totalPrice.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="outline" onClick={handleDownload} className="flex-1">
          <Download className="h-4 w-4 mr-2" aria-hidden="true" />
          Download Itinerary
        </Button>
        <Button variant="outline" onClick={handleShare} className="flex-1">
          <Share2 className="h-4 w-4 mr-2" aria-hidden="true" />
          Share Booking
        </Button>
        <Button onClick={onViewTrips} className="flex-1">
          View in My Trips
        </Button>
      </div>

      {/* New Booking */}
      <Button variant="secondary" onClick={onNewBooking} className="w-full">
        Book Another Flight
      </Button>

      {/* Support Info */}
      <div className="text-center text-sm text-surface-500 dark:text-surface-400 space-y-2">
        <p>Need help? Contact us:</p>
        <div className="flex items-center justify-center gap-4">
          <a href="mailto:support@enuguairlines.ng" className="flex items-center gap-1 link">
            <Mail className="h-4 w-4" aria-hidden="true" />
            support@enuguairlines.ng
          </a>
          <a href="tel:+23470036848247" className="flex items-center gap-1 link">
            <Phone className="h-4 w-4" aria-hidden="true" />
            +234 700 ENUGU AIR
          </a>
        </div>
      </div>
    </div>
  );
}