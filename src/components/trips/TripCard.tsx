/**
 * Trip Card Component
 * For My Trips page
 */

'use client';

import { Plane, Calendar, MapPin, Clock, ChevronRight, Download, CreditCard, AlertCircle, CheckCircle } from 'lucide-react';
import { cn, formatDate, formatTime, formatDuration, formatCurrency } from '@/lib/utils';
import { Button, Badge, Card } from '@/components/ui';
import type { Trip, BookingStatus, FlightStatusType, CabinClass } from '@/types';

const STATUS_CONFIG: Record<BookingStatus, { label: string; variant: 'success' | 'warning' | 'error' | 'neutral' | 'primary' }> = {
  pending: { label: 'Pending', variant: 'warning' },
  confirmed: { label: 'Confirmed', variant: 'success' },
  ticketed: { label: 'Ticketed', variant: 'primary' },
  cancelled: { label: 'Cancelled', variant: 'error' },
  expired: { label: 'Expired', variant: 'error' },
  modified: { label: 'Modified', variant: 'warning' },
  checkin_open: { label: 'Check-in Open', variant: 'primary' },
  checked_in: { label: 'Checked In', variant: 'success' },
  completed: { label: 'Completed', variant: 'neutral' },
  no_show: { label: 'No Show', variant: 'error' },
};

const FLIGHT_STATUS_LABELS: Record<FlightStatusType, string> = {
  scheduled: 'Scheduled',
  check_in: 'Check-in Open',
  boarding: 'Boarding',
  departed: 'Departed',
  in_air: 'In Air',
  landed: 'Landed',
  delayed: 'Delayed',
  cancelled: 'Cancelled',
  diverted: 'Diverted',
  unknown: 'Unknown',
};

interface TripCardProps {
  trip: Trip;
  onViewDetails: (pnr: string) => void;
  onCheckIn?: (pnr: string) => void;
  onCancel?: (pnr: string) => void;
  onModify?: (pnr: string) => void;
}

export function TripCard({ trip, onViewDetails, onCheckIn, onCancel, onModify }: TripCardProps) {
  const statusConfig = STATUS_CONFIG[trip.status];
  const isUpcoming = trip.flights[0] && new Date(trip.flights[0].departureTime) > new Date();
  const isPast = !isUpcoming;
  const firstFlight = trip.flights[0];
  const lastFlight = trip.flights[trip.flights.length - 1];

  return (
    <Card className={cn('p-6 transition-colors', isPast && 'opacity-75')}>
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        {/* Header */}
        <div className="flex items-start gap-4 flex-1">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30 flex-shrink-0">
            <Plane className="h-6 w-6 text-brand-600" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-semibold text-surface-900 dark:text-surface-50">
                {trip.bookingReference}
              </span>
              <Badge variant={statusConfig.variant}>
                {statusConfig.label}
              </Badge>
              {trip.checkInAvailable && (
                <Badge variant="primary">
                  Check-in Available
                </Badge>
              )}
            </div>
            <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
              Booked on {formatDate(trip.createdAt)} · {trip.passengers.length} passenger{trip.passengers.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Price */}
        <div className="text-right md:text-left flex-shrink-0">
          <p className="text-2xl font-bold text-surface-900 dark:text-surface-50 tabular-nums">
            {formatCurrency(trip.totalPrice.total, trip.totalPrice.currency)}
          </p>
          <p className="text-sm text-surface-500 dark:text-surface-400">
            {trip.paymentStatus === 'completed' ? 'Paid' : trip.paymentStatus.charAt(0).toUpperCase() + trip.paymentStatus.slice(1)}
          </p>
        </div>
      </div>

      {/* Flight Segments */}
      <div className="mt-6 space-y-4">
        {trip.flights.map((flight, index) => (
          <div
            key={index}
            className={cn(
              'p-4 rounded-xl border transition-colors',
              index === 0 ? 'border-brand-200 dark:border-brand-800 bg-brand-50/50 dark:bg-brand-900/10' : 'border-border'
            )}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Route */}
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-100 dark:bg-surface-800 flex-shrink-0">
                  <Plane className="h-5 w-5 text-surface-500" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-surface-900 dark:text-surface-50 truncate">
                    Enugu Air {flight.flightNumber}
                  </p>
                  <p className="text-sm text-surface-500 dark:text-surface-400">
                    {flight.origin.city} → {flight.destination.city} · {formatDuration(
                      new Date(flight.arrivalTime).getTime() - new Date(flight.departureTime).getTime()
                    )}
                  </p>
                </div>
              </div>

              {/* Times */}
              <div className="flex items-center gap-6 text-center md:text-left flex-1">
                <div>
                  <p className="text-lg font-bold text-surface-900 dark:text-surface-50 tabular-nums">
                    {formatTime(flight.departureTime)}
                  </p>
                  <p className="text-sm text-surface-600 dark:text-surface-400">
                    {flight.origin.code} · {formatDate(flight.departureTime, { weekday: 'short', day: 'numeric', month: 'short' })}
                  </p>
                </div>
                <div className="flex items-center justify-center gap-4 flex-1">
                  <div className="flex-1 h-px bg-surface-200 dark:bg-surface-700" />
                  <span className="text-sm text-surface-500 whitespace-nowrap">
                    {formatDuration(
                      new Date(flight.arrivalTime).getTime() - new Date(flight.departureTime).getTime()
                    )}
                  </span>
                  <div className="flex-1 h-px bg-surface-200 dark:bg-surface-700" />
                </div>
                <div>
                  <p className="text-lg font-bold text-surface-900 dark:text-surface-50 tabular-nums">
                    {formatTime(flight.arrivalTime)}
                  </p>
                  <p className="text-sm text-surface-600 dark:text-surface-400">
                    {flight.destination.code} · {formatDate(flight.arrivalTime, { weekday: 'short', day: 'numeric', month: 'short' })}
                  </p>
                </div>
              </div>

              {/* Status & Actions */}
              <div className="flex flex-col items-end gap-2 md:flex-row md:items-center md:gap-4">
                <Badge variant="status">
                  {FLIGHT_STATUS_LABELS[flight.status as unknown as FlightStatusType] || String(flight.status)}
                </Badge>
                {flight.seat && (
                  <span className="text-sm text-surface-600 dark:text-surface-400">
                    Seat {flight.seat}
                  </span>
                )}
                {flight.checkInStatus === 'available' && (
                  <Button variant="primary" size="sm" onClick={() => onCheckIn?.(trip.pnr)}>
                    Check In
                  </Button>
                )}
                {flight.checkInStatus === 'checked_in' && (
                  <Button variant="outline" size="sm">
                    Boarding Pass
                  </Button>
                )}
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-surface-500 dark:text-surface-400">
              {flight.cabinClass && (
                <span className="flex items-center gap-1">
                  <span className="font-medium">Cabin:</span>
                  <Badge variant="neutral" size="sm">
                    {flight.cabinClass.charAt(0).toUpperCase() + flight.cabinClass.slice(1)}
                  </Badge>
                </span>
              )}
              {flight.gate && (
                <span className="flex items-center gap-1">
                  Gate {flight.gate}
                </span>
              )}
              {flight.terminal && (
                <span className="flex items-center gap-1">
                  Terminal {flight.terminal}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-6 pt-4 border-t border-border flex flex-wrap gap-3">
        <Button variant="outline" onClick={() => onViewDetails(trip.pnr)} className="flex-1 sm:flex-initial">
          View Details
        </Button>
        {trip.checkInAvailable && (
          <Button variant="primary" onClick={() => onCheckIn?.(trip.pnr)} className="flex-1 sm:flex-initial">
            Check In
          </Button>
        )}
        {trip.canModify && isUpcoming && (
          <Button variant="outline" onClick={() => onModify?.(trip.pnr)} className="flex-1 sm:flex-initial">
            Modify
          </Button>
        )}
        {trip.canCancel && isUpcoming && (
          <Button variant="outline" onClick={() => onCancel?.(trip.pnr)} className="flex-1 sm:flex-initial text-status-error border-status-error hover:bg-status-error/10">
            Cancel
          </Button>
        )}
        <Button variant="ghost" size="sm" className="ml-auto">
          <Download className="h-4 w-4 mr-1" aria-hidden="true" />
          Download
        </Button>
      </div>
    </Card>
  );
}

// Empty State
export function EmptyTripsState({ onBookFlight }: { onBookFlight: () => void }) {
  return (
    <div className="text-center py-16">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-surface-100 dark:bg-surface-800 mx-auto mb-6">
        <Plane className="h-10 w-10 text-surface-400" aria-hidden="true" />
      </div>
      <h2 className="heading-2 mb-2">No trips yet</h2>
      <p className="text-surface-600 dark:text-surface-400 mb-6 max-w-md mx-auto">
        You don't have any upcoming or past trips. Book your first flight with Enugu Air today!
      </p>
      <Button size="lg" onClick={onBookFlight}>
        Book a Flight
      </Button>
    </div>
  );
}

// Trip Tabs
export function TripTabs({
  activeTab,
  onTabChange,
  upcomingCount,
  pastCount,
}: {
  activeTab: 'upcoming' | 'past';
  onTabChange: (tab: 'upcoming' | 'past') => void;
  upcomingCount: number;
  pastCount: number;
}) {
  return (
    <div className="flex border-b border-border" role="tablist">
      <button
        role="tab"
        aria-selected={activeTab === 'upcoming'}
        onClick={() => onTabChange('upcoming')}
        className={cn(
          'flex-1 py-4 px-4 font-medium border-b-2 transition-colors',
          activeTab === 'upcoming'
            ? 'border-brand-600 text-brand-600'
            : 'border-transparent text-surface-500 hover:text-surface-900 dark:hover:text-surface-50'
        )}
      >
        Upcoming <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-brand-100 dark:bg-brand-900 text-brand-700 dark:text-brand-300">{upcomingCount}</span>
      </button>
      <button
        role="tab"
        aria-selected={activeTab === 'past'}
        onClick={() => onTabChange('past')}
        className={cn(
          'flex-1 py-4 px-4 font-medium border-b-2 transition-colors',
          activeTab === 'past'
            ? 'border-brand-600 text-brand-600'
            : 'border-transparent text-surface-500 hover:text-surface-900 dark:hover:text-surface-50'
        )}
      >
        Past <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-300">{pastCount}</span>
      </button>
    </div>
  );
}