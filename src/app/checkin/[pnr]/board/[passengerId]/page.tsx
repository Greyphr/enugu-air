/**
 * Boarding Pass Page
 */

'use client';

import { useParams } from 'next/navigation';
import { Plane, Calendar, MapPin, Clock, User, QrCode, Armchair, Luggage, ScanLine } from 'lucide-react';
import { formatTime, formatDate, formatDuration, cn } from '@/lib/utils';
import { Card, Badge, Button } from '@/components/ui';
import type { Passenger, FlightStatusType, Airport } from '@/types';

interface BoardingPassFlight {
  id: string;
  flightNumber: string;
  airline: { code: string; name: string };
  origin: Airport;
  destination: Airport;
  departureTime: string;
  arrivalTime: string;
  duration: number;
  aircraft: { code: string; name: string };
  cabinClass: 'economy' | 'premium' | 'business' | 'first';
  status: FlightStatusType;
  gate?: string;
  terminal?: string;
  boardingTime?: string;
  checkInStatus?: 'not_available' | 'available' | 'checked_in' | 'boarded';
}

const CABIN_LABELS: Record<string, string> = {
  economy: 'Economy',
  premium: 'Premium Economy',
  business: 'Business',
  first: 'First',
};

const BAGGAGE_LABELS: Record<string, string> = {
  economy: '1 × 23 kg',
  premium: '2 × 23 kg',
  business: '2 × 32 kg',
  first: '3 × 32 kg',
};

export default function BoardingPassPage() {
  const params = useParams();
  const pnr = params.pnr as string;
  const passengerId = params.passengerId as string;

  // In a real app, this would come from a service call
  // For now, using mock data structure
  const flight: BoardingPassFlight = {
    id: '1',
    flightNumber: 'EA 101',
    airline: { code: 'EA', name: 'Enugu Air' },
    origin: { code: 'ENU', name: 'Akanu Ibiam International Airport', city: 'Enugu', country: 'Nigeria', timezone: 'Africa/Lagos' },
    destination: { code: 'LOS', name: 'Murtala Muhammed International Airport', city: 'Lagos', country: 'Nigeria', timezone: 'Africa/Lagos' },
    departureTime: new Date('2026-12-09T07:30:00+01:00').toISOString(),
    arrivalTime: new Date('2026-12-09T08:45:00+01:00').toISOString(),
    duration: 75,
    aircraft: { code: 'B738', name: 'Boeing 737-800' },
    cabinClass: 'economy',
    status: 'scheduled',
    gate: 'A4',
    terminal: '1',
    boardingTime: new Date('2026-12-09T07:00:00+01:00').toISOString(),
    checkInStatus: 'checked_in',
  };

  const passenger: Passenger = {
    id: passengerId,
    title: 'Mr',
    firstName: 'John',
    middleName: '',
    lastName: 'Doe',
    dateOfBirth: '1990-01-01',
    gender: 'M',
    email: 'john.doe@example.com',
    phone: '+2348012345678',
    nationality: 'Nigeria',
    frequentFlyerNumber: 'EA123456',
  };

  const seat = '12A';

  const isBoarding = new Date() >= new Date(flight.boardingTime!) && new Date() < new Date(flight.departureTime);
  const isGateClosed = new Date() >= new Date(flight.departureTime);

  return (
    <div className="section min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Boarding Pass Card */}
        <Card className="overflow-hidden shadow-2xl border-none">
          {/* Top Stripe */}
          <div className={cn(
            'h-4',
            isGateClosed ? 'bg-status-error' : isBoarding ? 'bg-status-success' : 'bg-brand-600'
          )} />

          {/* Main Content */}
          <div className="p-6 space-y-6">
            {/* Airline Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                  <Plane className="h-5 w-5 text-brand-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-bold text-lg text-surface-900 dark:text-surface-50">Enugu Air</p>
                  <p className="text-xs text-surface-500">BOARDING PASS</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-surface-500">PNR</p>
                <p className="font-mono font-semibold text-surface-900 dark:text-surface-50">{pnr}</p>
              </div>
            </div>

            {/* Passenger Info */}
            <div className="border-t border-b border-border py-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-surface-500 uppercase tracking-wider">Passenger</p>
                <Badge variant={isGateClosed ? 'error' : isBoarding ? 'success' : 'primary'}>
                  {isGateClosed ? 'GATE CLOSED' : isBoarding ? 'BOARDING NOW' : 'CHECKED IN'}
                </Badge>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-surface-100 dark:bg-surface-800">
                  <User className="h-6 w-6 text-surface-500" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xl font-bold text-surface-900 dark:text-surface-50">{passenger.firstName} {passenger.lastName}</p>
                  <p className="text-sm text-surface-500">Adult · {CABIN_LABELS[flight.cabinClass]}</p>
                </div>
              </div>
            </div>

            {/* Flight Route */}
            <div className="relative">
              <div className="flex items-center justify-between">
                {/* Origin */}
                <div className="flex-1 text-center">
                  <p className="text-3xl font-bold text-surface-900 dark:text-surface-50">{flight.origin.code}</p>
                  <p className="text-xs text-surface-500 mt-1">{flight.origin.city}</p>
                  <p className="text-xs text-surface-500">{flight.origin.name}</p>
                </div>

                {/* Flight Info */}
                <div className="flex-1 flex flex-col items-center gap-2 px-4">
                  <div className="flex items-center gap-2 text-surface-400">
                    <Plane className="h-4 w-4" aria-hidden="true" />
                    <span className="w-24 h-px bg-surface-300 dark:bg-surface-600" />
                    <Plane className="h-4 w-4 rotate-180" aria-hidden="true" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-surface-900 dark:text-surface-50">
                      {flight.flightNumber}
                    </p>
                    <p className="text-xs text-surface-500">{flight.aircraft.name}</p>
                  </div>
                  <p className="text-xs text-surface-500">
                    {formatDuration(flight.duration)}
                  </p>
                </div>

                {/* Destination */}
                <div className="flex-1 text-center">
                  <p className="text-3xl font-bold text-surface-900 dark:text-surface-50">{flight.destination.code}</p>
                  <p className="text-xs text-surface-500 mt-1">{flight.destination.city}</p>
                  <p className="text-xs text-surface-500">{flight.destination.name}</p>
                </div>
              </div>
            </div>

            {/* Times & Details */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-surface-500 uppercase tracking-wider">Departure</p>
                <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">
                  {formatTime(flight.departureTime)}
                </p>
                <p className="text-xs text-surface-500">
                  {formatDate(flight.departureTime, { weekday: 'short', day: 'numeric', month: 'short' })}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-surface-500 uppercase tracking-wider">Arrival</p>
                <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">
                  {formatTime(flight.arrivalTime)}
                </p>
                <p className="text-xs text-surface-500">
                  {formatDate(flight.arrivalTime, { weekday: 'short', day: 'numeric', month: 'short' })}
                </p>
              </div>
            </div>

            {/* Boarding Time */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                  <Calendar className="h-5 w-5 text-brand-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-surface-500">Boarding</p>
                  <p className="font-semibold text-surface-900 dark:text-surface-50">
                    {formatTime(flight.boardingTime!)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-right">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                  <Clock className="h-5 w-5 text-brand-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-surface-500">Gate Closes</p>
                  <p className="font-semibold text-surface-900 dark:text-surface-50">
                    {formatTime(new Date(new Date(flight.departureTime).getTime() - 15 * 60 * 1000))}
                  </p>
                </div>
              </div>
            </div>

            {/* Gate & Seat Info */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                <p className="text-xs text-surface-500 uppercase tracking-wider">Gate</p>
                <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">{flight.gate}</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                <p className="text-xs text-surface-500 uppercase tracking-wider">Seat</p>
                <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">{seat}</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                <p className="text-xs text-surface-500 uppercase tracking-wider">Terminal</p>
                <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">{flight.terminal}</p>
              </div>
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-center gap-4 p-4 rounded-xl border border-border">
              <p className="text-xs text-surface-500 uppercase tracking-wider">Scan at Gate</p>
              <div className="flex h-32 w-32 items-center justify-center bg-white rounded-lg">
                <QrCode className="h-28 w-28 text-surface-900" aria-label="Boarding pass QR code" />
              </div>
              <div className="flex items-center gap-2 text-xs text-surface-500">
                <ScanLine className="h-3 w-3 animate-pulse" aria-hidden="true" />
                <span>Present this screen for boarding</span>
              </div>
            </div>

            {/* Baggage */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                  <Luggage className="h-5 w-5 text-brand-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-surface-500 uppercase tracking-wider">Checked Baggage</p>
                  <p className="font-medium text-surface-900 dark:text-surface-50">
                    {BAGGAGE_LABELS[flight.cabinClass]}
                  </p>
                </div>
              </div>
              {passenger.frequentFlyerNumber && (
                <div className="text-right">
                  <p className="text-xs text-surface-500 uppercase tracking-wider">Frequent Flyer</p>
                  <p className="font-mono font-medium text-surface-900 dark:text-surface-50">
                    {passenger.frequentFlyerNumber}
                  </p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button variant="secondary" className="flex-1">Add to Wallet</Button>
              <Button variant="outline" className="flex-1">Screenshot</Button>
            </div>

            {/* Disclaimer */}
            <p className="text-xs text-center text-surface-500">
              This is a demo boarding pass. Gate and seat assignments may change.
              Please verify on airport screens before proceeding to gate.
            </p>
          </div>

          {/* Bottom Stripe */}
          <div className="h-2 bg-brand-600" />
        </Card>

        {/* Demo Notice */}
        <div className="mt-6 p-4 text-center rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
          <p className="text-sm text-amber-800 dark:text-amber-200">
            <strong>DEMO MODE:</strong> This is a prototype. No actual check-in or boarding pass has been issued.
          </p>
        </div>
      </div>
    </div>
  );
}