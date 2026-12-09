/**
 * Enugu Air Mock Trip Data
 * For My Trips section - DEMO DATA ONLY
 */

import type { Trip, TripFlight, TripPassenger, Airport, PriceBreakdown, BookingStatus, PaymentStatus, FlightStatusType, CabinClass } from '@/types';
import { getAirportByCode } from './airports';

const ENU = getAirportByCode('ENU')!;
const LOS = getAirportByCode('LOS')!;
const ABV = getAirportByCode('ABV')!;
const DLA = getAirportByCode('DLA')!;
const KAN = getAirportByCode('KAN')!;

function createPrice(total: number): PriceBreakdown {
  return {
    baseFare: Math.round(total * 0.7),
    taxes: Math.round(total * 0.2),
    fees: Math.round(total * 0.1),
    total,
    currency: 'NGN',
  };
}

function createBaggage(cabin: CabinClass) {
  const allowances: Record<CabinClass, { carryOn: any; checked: any }> = {
    economy: {
      carryOn: { count: 1, weightKg: 7 },
      checked: [{ count: 1, weightKg: 23 }],
    },
    premium: {
      carryOn: { count: 1, weightKg: 10 },
      checked: [{ count: 2, weightKg: 23 }],
    },
    business: {
      carryOn: { count: 2, weightKg: 10 },
      checked: [{ count: 2, weightKg: 32 }],
    },
    first: {
      carryOn: { count: 2, weightKg: 15 },
      checked: [{ count: 3, weightKg: 32 }],
    },
  };
  return allowances[cabin];
}

export const mockTrips: Trip[] = [
  // Upcoming trip
  {
    pnr: 'ENAB12',
    bookingReference: 'EE-20261209-ENAB12',
    status: 'confirmed',
    createdAt: '2026-11-15T10:30:00+01:00',
    updatedAt: '2026-11-15T10:30:00+01:00',
    passengers: [
      { id: 'PAX1', name: 'Chidi Okonkwo', frequentFlyerNumber: 'EN778899' },
      { id: 'PAX2', name: 'Ada Okonkwo' },
    ],
    flights: [
      {
        flightNumber: 'EE1403',
        origin: ENU,
        destination: LOS,
        departureTime: '2026-12-09T09:10:00+01:00',
        arrivalTime: '2026-12-09T10:25:00+01:00',
        cabinClass: 'economy',
        status: 'scheduled',
        seat: '12A',
        baggage: createBaggage('economy'),
        checkInStatus: 'available',
      },
      {
        flightNumber: 'EE1404',
        origin: LOS,
        destination: ENU,
        departureTime: '2026-12-16T16:30:00+01:00',
        arrivalTime: '2026-12-16T17:45:00+01:00',
        cabinClass: 'economy',
        status: 'scheduled',
        baggage: createBaggage('economy'),
        checkInStatus: 'not_available',
      },
    ],
    totalPrice: createPrice(104000),
    paymentStatus: 'completed',
    checkInAvailable: true,
    checkInUrl: '/checkin/ENAB12',
    canModify: true,
    canCancel: true,
    supportContact: 'support@enuguairlines.ng',
  },
  // Another upcoming trip
  {
    pnr: 'ENCD34',
    bookingReference: 'EE-20261210-ENCD34',
    status: 'confirmed',
    createdAt: '2026-11-20T14:15:00+01:00',
    updatedAt: '2026-11-20T14:15:00+01:00',
    passengers: [
      { id: 'PAX3', name: 'Emeka Nwosu', frequentFlyerNumber: 'EN112233' },
    ],
    flights: [
      {
        flightNumber: 'EE1490',
        origin: ENU,
        destination: DLA,
        departureTime: '2026-12-12T12:55:00+01:00',
        arrivalTime: '2026-12-12T14:40:00+01:00',
        cabinClass: 'business',
        status: 'scheduled',
        seat: '3A',
        baggage: createBaggage('business'),
        checkInStatus: 'available',
      },
    ],
    totalPrice: createPrice(220000),
    paymentStatus: 'completed',
    checkInAvailable: true,
    checkInUrl: '/checkin/ENCD34',
    canModify: true,
    canCancel: true,
    supportContact: 'support@enuguairlines.ng',
  },
  // Past trip
  {
    pnr: 'ENEF56',
    bookingReference: 'EE-20261101-ENEF56',
    status: 'completed',
    createdAt: '2026-10-10T09:00:00+01:00',
    updatedAt: '2026-11-05T18:30:00+01:00',
    passengers: [
      { id: 'PAX4', name: 'Fatima Abdullahi' },
    ],
    flights: [
      {
        flightNumber: 'EE1401',
        origin: ENU,
        destination: ABV,
        departureTime: '2026-11-01T09:00:00+01:00',
        arrivalTime: '2026-11-01T10:10:00+01:00',
        cabinClass: 'premium',
        status: 'landed',
        seat: '5C',
        baggage: createBaggage('premium'),
        checkInStatus: 'checked_in',
      },
      {
        flightNumber: 'EE1402',
        origin: ABV,
        destination: ENU,
        departureTime: '2026-11-05T11:00:00+01:00',
        arrivalTime: '2026-11-05T12:10:00+01:00',
        cabinClass: 'premium',
        status: 'landed',
        seat: '5D',
        baggage: createBaggage('premium'),
        checkInStatus: 'checked_in',
      },
    ],
    totalPrice: createPrice(145000),
    paymentStatus: 'completed',
    checkInAvailable: false,
    canModify: false,
    canCancel: false,
    supportContact: 'support@enuguairlines.ng',
  },
  // Cancelled trip
  {
    pnr: 'ENGH78',
    bookingReference: 'EE-20261015-ENGH78',
    status: 'cancelled',
    createdAt: '2026-09-20T11:00:00+01:00',
    updatedAt: '2026-10-10T10:00:00+01:00',
    passengers: [
      { id: 'PAX5', name: 'Ibrahim Musa' },
    ],
    flights: [
      {
        flightNumber: 'EE1411',
        origin: ENU,
        destination: LOS,
        departureTime: '2026-10-20T19:15:00+01:00',
        arrivalTime: '2026-10-20T20:30:00+01:00',
        cabinClass: 'economy',
        status: 'cancelled',
        baggage: createBaggage('economy'),
        checkInStatus: 'not_available',
      },
    ],
    totalPrice: createPrice(46000),
    paymentStatus: 'refunded',
    checkInAvailable: false,
    canModify: false,
    canCancel: false,
    supportContact: 'support@enuguairlines.ng',
  },
];

export function getUpcomingTrips(): Trip[] {
  const now = new Date();
  return mockTrips.filter((trip) => {
    const firstFlight = trip.flights[0];
    return new Date(firstFlight.departureTime) > now && trip.status !== 'cancelled';
  });
}

export function getPastTrips(): Trip[] {
  const now = new Date();
  return mockTrips.filter((trip) => {
    const lastFlight = trip.flights[trip.flights.length - 1];
    return new Date(lastFlight.arrivalTime) < now || trip.status === 'cancelled';
  });
}

export function getTripByPnr(pnr: string): Trip | undefined {
  return mockTrips.find((t) => t.pnr === pnr);
}