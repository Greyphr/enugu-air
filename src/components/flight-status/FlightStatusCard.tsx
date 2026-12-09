/**
 * Flight Status Card Component
 */

'use client';

import { Plane, MapPin, Clock, Calendar, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { cn, formatTime, formatDate, formatDuration } from '@/lib/utils';
import { Badge, Card, Input, Button } from '@/components/ui';
import type { FlightStatus, FlightStatusType } from '@/types';

const STATUS_CONFIG: Record<FlightStatusType, { label: string; icon: any; color: string }> = {
  scheduled: { label: 'Scheduled', icon: Calendar, color: 'status-scheduled' },
  check_in: { label: 'Check-in Open', icon: Loader2, color: 'status-check-in' },
  boarding: { label: 'Boarding', icon: Loader2, color: 'status-boarding' },
  departed: { label: 'Departed', icon: Plane, color: 'status-departed' },
  in_air: { label: 'In Air', icon: Plane, color: 'status-in-air' },
  landed: { label: 'Landed', icon: CheckCircle, color: 'status-landed' },
  delayed: { label: 'Delayed', icon: AlertTriangle, color: 'status-delayed' },
  cancelled: { label: 'Cancelled', icon: AlertTriangle, color: 'status-cancelled' },
  diverted: { label: 'Diverted', icon: AlertTriangle, color: 'status-diverted' },
  unknown: { label: 'Unknown', icon: AlertTriangle, color: 'status-unknown' },
};

interface FlightStatusCardProps {
  flight: FlightStatus;
  compact?: boolean;
  onClick?: () => void;
}

export function FlightStatusCard({ flight, compact = false, onClick }: FlightStatusCardProps) {
  const statusConfig = STATUS_CONFIG[flight.status];

  const getTimeDisplay = (time?: string, scheduled?: string) => {
    if (!time) return '—';
    const formatted = formatTime(time);
    if (scheduled && time !== scheduled) {
      return (
        <span className="flex items-center gap-1">
          <span className="font-medium">{formatted}</span>
          <span className="text-xs text-status-warning">(was {formatTime(scheduled)})</span>
        </span>
      );
    }
    return formatted;
  };

  if (compact) {
    return (
      <div
        className={cn('card p-4 flex items-center gap-4 transition-colors', onClick && 'cursor-pointer hover:bg-surface-50 dark:hover:bg-surface-800/50')}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick?.(); }}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30 flex-shrink-0">
          <Plane className="h-6 w-6 text-brand-600" aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-surface-900 dark:text-surface-50 truncate">
              Enugu Air {flight.flightNumber}
            </span>
            <Badge variant="status">{flight.status.replace('_', ' ')}</Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-surface-500 dark:text-surface-400 mt-1">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {flight.origin.code} → {flight.destination.code}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {formatTime(flight.scheduledDeparture)} – {formatTime(flight.scheduledArrival)}
            </span>
            {flight.gate && (
              <span className="flex items-center gap-1">
                <span>Gate {flight.gate}</span>
              </span>
            )}
          </div>
        </div>
        {flight.status === 'delayed' && flight.delayReason && (
          <div className="flex items-center gap-1 text-sm text-status-warning">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{flight.delayReason}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <Card className="p-6" role="article">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30 flex-shrink-0">
            <Plane className="h-7 w-7 text-brand-600" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-2xl font-bold text-surface-900 dark:text-surface-50">
                Enugu Air {flight.flightNumber}
              </span>
              <Badge variant="status" size="lg">
                {statusConfig.label}
              </Badge>
              {flight.operatingCarrier !== 'EE' && (
                <Badge variant="neutral" size="sm">
                  Operated by {flight.operatingCarrier}
                </Badge>
              )}
            </div>
            <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
              Last updated: {formatDate(flight.lastUpdated, { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>

        {/* Delay Indicator */}
        {flight.status === 'delayed' && flight.delayReason && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800">
            <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0" aria-hidden="true" />
            <span className="text-sm text-amber-800 dark:text-amber-200">{flight.delayReason}</span>
          </div>
        )}
      </div>

      {/* Route & Times */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Departure */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-surface-500 dark:text-surface-400">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Departure</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                <MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-surface-900 dark:text-surface-50">
                  {flight.origin.code} — {flight.origin.city}
                </p>
                <p className="text-sm text-surface-500 dark:text-surface-400">
                  {flight.origin.name}
                </p>
              </div>
            </div>
            <div className="pl-10 space-y-1">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-surface-500" aria-hidden="true" />
                <span>Scheduled:</span>
                <span className="font-medium tabular-nums">{formatTime(flight.scheduledDeparture)}</span>
              </div>
              {flight.estimatedDeparture && flight.estimatedDeparture !== flight.scheduledDeparture && (
                <div className="flex items-center gap-2 text-status-warning">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Estimated:</span>
                  <span className="font-medium tabular-nums">{formatTime(flight.estimatedDeparture)}</span>
                </div>
              )}
              {flight.actualDeparture && (
                <div className="flex items-center gap-2 text-status-success">
                  <CheckCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Actual:</span>
                  <span className="font-medium tabular-nums">{formatTime(flight.actualDeparture)}</span>
                </div>
              )}
              {flight.terminal && (
                <div className="flex items-center gap-2">
                  <span className="text-surface-500">Terminal:</span>
                  <span className="font-medium">{flight.terminal}</span>
                </div>
              )}
              {flight.gate && (
                <div className="flex items-center gap-2">
                  <span className="text-surface-500">Gate:</span>
                  <span className="font-medium">{flight.gate}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Flight Path */}
        <div className="flex flex-col items-center justify-center md:hidden">
          <div className="w-full h-px bg-surface-200 dark:bg-surface-700" />
        </div>

        <div className="flex flex-col items-center md:items-stretch md:flex-row md:items-center gap-4 relative">
          <div className="flex w-full items-center relative">
            <div className="flex-1 h-px bg-surface-200 dark:bg-surface-700" />
            <div className="relative flex h-10 w-10 items-center justify-center -mx-5">
              <div className="absolute h-3 w-3 rounded-full bg-brand-600 z-10" aria-hidden="true" />
              <Plane className="h-5 w-5 text-brand-600 rotate-90 z-10" aria-hidden="true" />
            </div>
            <div className="flex-1 h-px bg-surface-200 dark:bg-surface-700" />
          </div>
          <div className="text-center md:text-left hidden md:block">
            <p className="text-sm text-surface-500 dark:text-surface-400">{formatDuration(0)}</p>
            <p className="font-medium text-surface-900 dark:text-surface-50">{flight.origin.code} → {flight.destination.code}</p>
          </div>
        </div>

        <div className="flex w-full items-center relative md:hidden">
          <div className="flex-1 h-px bg-surface-200 dark:bg-surface-700" />
          <div className="relative flex h-10 w-10 items-center justify-center -mx-5">
            <div className="absolute h-3 w-3 rounded-full bg-brand-600 z-10" aria-hidden="true" />
            <Plane className="h-5 w-5 text-brand-600 rotate-90 z-10" aria-hidden="true" />
          </div>
          <div className="flex-1 h-px bg-surface-200 dark:bg-surface-700" />
        </div>

        {/* Arrival */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-surface-500 dark:text-surface-400">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Arrival</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                <MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-surface-900 dark:text-surface-50">
                  {flight.destination.code} — {flight.destination.city}
                </p>
                <p className="text-sm text-surface-500 dark:text-surface-400">
                  {flight.destination.name}
                </p>
              </div>
            </div>
            <div className="pl-10 space-y-1">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-surface-500" aria-hidden="true" />
                <span>Scheduled:</span>
                <span className="font-medium tabular-nums">{formatTime(flight.scheduledArrival)}</span>
              </div>
              {flight.estimatedArrival && flight.estimatedArrival !== flight.scheduledArrival && (
                <div className="flex items-center gap-2 text-status-warning">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Estimated:</span>
                  <span className="font-medium tabular-nums">{formatTime(flight.estimatedArrival)}</span>
                </div>
              )}
              {flight.actualArrival && (
                <div className="flex items-center gap-2 text-status-success">
                  <CheckCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Actual:</span>
                  <span className="font-medium tabular-nums">{formatTime(flight.actualArrival)}</span>
                </div>
              )}
              {flight.terminal && (
                <div className="flex items-center gap-2">
                  <span className="text-surface-500">Terminal:</span>
                  <span className="font-medium">{flight.terminal}</span>
                </div>
              )}
              {flight.gate && (
                <div className="flex items-center gap-2">
                  <span className="text-surface-500">Gate:</span>
                  <span className="font-medium">{flight.gate}</span>
                </div>
              )}
              {flight.baggageClaim && (
                <div className="flex items-center gap-2">
                  <span className="text-surface-500">Baggage:</span>
                  <span className="font-medium">Claim {flight.baggageClaim}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      {(flight.terminal || flight.gate || flight.baggageClaim) && (
        <div className="mt-6 pt-6 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-4">
          {flight.terminal && (
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                <span className="text-lg">🏢</span>
              </div>
              <div>
                <p className="text-sm text-surface-500 dark:text-surface-400">Terminal</p>
                <p className="font-medium text-surface-900 dark:text-surface-50">{flight.terminal}</p>
              </div>
            </div>
          )}
          {flight.gate && (
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                <span className="text-lg">🚪</span>
              </div>
              <div>
                <p className="text-sm text-surface-500 dark:text-surface-400">Gate</p>
                <p className="font-medium text-surface-900 dark:text-surface-50">{flight.gate}</p>
              </div>
            </div>
          )}
          {flight.baggageClaim && (
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                <span className="text-lg">🛄</span>
              </div>
              <div>
                <p className="text-sm text-surface-500 dark:text-surface-400">Baggage Claim</p>
                <p className="font-medium text-surface-900 dark:text-surface-50">{flight.baggageClaim}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

// Flight Status Search Form
export function FlightStatusSearchForm({
  onSearch,
  initialValues,
  isLoading,
}: {
  onSearch: (params: { flightNumber?: string; origin?: string; destination?: string; date: string }) => void;
  initialValues?: { flightNumber?: string; origin?: string; destination?: string; date: string };
  isLoading?: boolean;
}) {
  const [searchType, setSearchType] = useState<'flight' | 'route'>('flight');
  const [flightNumber, setFlightNumber] = useState(initialValues?.flightNumber || '');
  const [origin, setOrigin] = useState(initialValues?.origin || '');
  const [destination, setDestination] = useState(initialValues?.destination || '');
  const [date, setDate] = useState(initialValues?.date || new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchType === 'flight') {
      onSearch({ flightNumber, date });
    } else {
      onSearch({ origin, destination, date });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6 space-y-6">
      <h2 className="heading-4">Check Flight Status</h2>

      <div className="flex gap-2" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={searchType === 'flight'}
          onClick={() => setSearchType('flight')}
          className={cn(
            'flex-1 py-3 px-4 rounded-xl font-medium transition-colors',
            searchType === 'flight'
              ? 'bg-brand-600 text-white'
              : 'text-surface-600 hover:bg-surface-100 dark:hover:bg-surface-800'
          )}
        >
          By Flight Number
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={searchType === 'route'}
          onClick={() => setSearchType('route')}
          className={cn(
            'flex-1 py-3 px-4 rounded-xl font-medium transition-colors',
            searchType === 'route'
              ? 'bg-brand-600 text-white'
              : 'text-surface-600 hover:bg-surface-100 dark:hover:bg-surface-800'
          )}
        >
          By Route
        </button>
      </div>

      {searchType === 'flight' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Flight Number"
            placeholder="e.g., EE1403"
            value={flightNumber}
            onChange={(e) => setFlightNumber(e.target.value.toUpperCase())}
            required
          />
          <Input
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            min={new Date().toISOString().split('T')[0]}
          />
        </div>
      )}

      {searchType === 'route' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="form-group">
            <label className="label">From</label>
            <select
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="select"
              required
            >
              <option value="">Select airport</option>
              <option value="ENU">Enugu (ENU)</option>
              <option value="LOS">Lagos (LOS)</option>
              <option value="ABV">Abuja (ABV)</option>
              <option value="KAN">Kano (KAN)</option>
              <option value="PHC">Port Harcourt (PHC)</option>
              <option value="DLA">Douala (DLA)</option>
            </select>
          </div>
          <div className="form-group">
            <label className="label">To</label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="select"
              required
            >
              <option value="">Select airport</option>
              <option value="ENU">Enugu (ENU)</option>
              <option value="LOS">Lagos (LOS)</option>
              <option value="ABV">Abuja (ABV)</option>
              <option value="KAN">Kano (KAN)</option>
              <option value="PHC">Port Harcourt (PHC)</option>
              <option value="DLA">Douala (DLA)</option>
            </select>
          </div>
          <div className="form-group">
            <label className="label">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="input"
              required
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>
      )}

      <Button type="submit" loading={isLoading} className="w-full">
        Check Status
      </Button>
    </form>
  );
}

// Need to import useState
import { useState } from 'react';