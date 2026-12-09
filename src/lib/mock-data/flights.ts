/**
 * Enugu Air Mock Flight Data
 * Based on published schedule for 9 December 2026 (Wednesday)
 * All times in WAT (UTC+1)
 * DEMO DATA ONLY - Not live operational data
 */

import type { FlightOffer, FlightSegment, Airport, FareOption, PriceBreakdown, BaggageAllowance, CabinClass } from '@/types';
import { airports, getAirportByCode } from './airports';

const ENU = getAirportByCode('ENU')!;
const LOS = getAirportByCode('LOS')!;
const ABV = getAirportByCode('ABV')!;
const KAN = getAirportByCode('KAN')!;
const DLA = getAirportByCode('DLA')!;
const PHC = getAirportByCode('PHC')!;
const QOW = getAirportByCode('QOW')!;
const BNI = getAirportByCode('BNI')!;
const ABB = getAirportByCode('ABB')!;
const QRW = getAirportByCode('QRW')!;

function createSegment(
  flightNumber: string,
  origin: Airport,
  destination: Airport,
  depTime: string,
  arrTime: string,
  duration: number
): FlightSegment {
  return {
    flightNumber,
    marketingCarrier: 'EE',
    operatingCarrier: 'EE',
    aircraft: 'Embraer E195-E2',
    origin,
    destination,
    departureTime: depTime,
    arrivalTime: arrTime,
    duration,
    isDirect: true,
  };
}

function createPrice(baseFare: number, taxes: number = 15000, fees: number = 5000): PriceBreakdown {
  return {
    baseFare,
    taxes,
    fees,
    total: baseFare + taxes + fees,
    currency: 'NGN',
  };
}

function createBaggage(cabin: CabinClass): BaggageAllowance {
  const allowances: Record<CabinClass, BaggageAllowance> = {
    economy: {
      carryOn: { count: 1, weightKg: 7, dimensionsCm: { length: 55, width: 35, height: 25 } },
      checked: [{ count: 1, weightKg: 23, description: '1 piece up to 23kg' }],
    },
    premium: {
      carryOn: { count: 1, weightKg: 10, dimensionsCm: { length: 55, width: 35, height: 25 } },
      checked: [{ count: 2, weightKg: 23, description: '2 pieces up to 23kg each' }],
    },
    business: {
      carryOn: { count: 2, weightKg: 10, dimensionsCm: { length: 55, width: 35, height: 25 } },
      checked: [{ count: 2, weightKg: 32, description: '2 pieces up to 32kg each' }],
    },
    first: {
      carryOn: { count: 2, weightKg: 15, dimensionsCm: { length: 55, width: 35, height: 25 } },
      checked: [{ count: 3, weightKg: 32, description: '3 pieces up to 32kg each' }],
    },
  };
  return allowances[cabin];
}

function createFareOptions(flightId: string, basePrices: Partial<Record<CabinClass, number>>): FareOption[] {
  const cabins: CabinClass[] = ['economy', 'premium', 'business'];
  return cabins.map((cabin) => ({
    code: `${flightId}-${cabin.toUpperCase()}`,
    name: cabin.charAt(0).toUpperCase() + cabin.slice(1),
    cabinClass: cabin,
    price: createPrice(basePrices[cabin] ?? 0),
    availability: Math.floor(Math.random() * 9) + 1,
    restrictions: [
      { type: 'change', description: 'Changes permitted with fee', penalty: 15000 },
      { type: 'cancel', description: 'Cancellation permitted with fee', penalty: 25000 },
      { type: 'baggage', description: 'As per cabin allowance' },
    ],
    includedServices: ['Standard seat selection', 'Meals as per cabin', 'In-flight entertainment'],
    optionalServices: [
      { code: 'EXTRA_BAG', name: 'Extra Baggage', description: 'Additional 23kg checked bag', price: 15000, currency: 'NGN' },
      { code: 'SEAT_SEL', name: 'Preferred Seat', description: 'Window/Aisle/Exit row', price: 5000, currency: 'NGN' },
      { code: 'WIFI', name: 'In-flight WiFi', description: 'Full flight access', price: 8000, currency: 'NGN' },
    ],
  }));
}

// 9 December 2026 Schedule - Enugu Departures
export const mockFlights: FlightOffer[] = [
  // EE1401 ENU → ABV 09:00
  {
    id: 'EE1401-2026-12-09',
    segments: [createSegment('EE1401', ENU, ABV, '2026-12-09T09:00:00+01:00', '2026-12-09T10:10:00+01:00', 70)],
    totalDuration: 70,
    isDirect: true,
    fareOptions: createFareOptions('EE1401', { economy: 45000, premium: 75000, business: 120000 }),
    baggageAllowance: createBaggage('economy'),
    amenities: ['Refreshments', 'In-flight magazine'],
  },
  // EE1403 ENU → LOS 09:10
  {
    id: 'EE1403-2026-12-09',
    segments: [createSegment('EE1403', ENU, LOS, '2026-12-09T09:10:00+01:00', '2026-12-09T10:25:00+01:00', 75)],
    totalDuration: 75,
    isDirect: true,
    fareOptions: createFareOptions('EE1403', { economy: 52000, premium: 85000, business: 135000 }),
    baggageAllowance: createBaggage('economy'),
    amenities: ['Refreshments', 'In-flight magazine'],
  },
  // EE1490 ENU → DLA 12:55
  {
    id: 'EE1490-2026-12-09',
    segments: [createSegment('EE1490', ENU, DLA, '2026-12-09T12:55:00+01:00', '2026-12-09T14:40:00+01:00', 105)],
    totalDuration: 105,
    isDirect: true,
    fareOptions: createFareOptions('EE1490', { economy: 85000, premium: 140000, business: 220000 }),
    baggageAllowance: createBaggage('economy'),
    amenities: ['Meal service', 'In-flight entertainment', 'Duty-free'],
  },
  // EE1407 ENU → LOS 14:10
  {
    id: 'EE1407-2026-12-09',
    segments: [createSegment('EE1407', ENU, LOS, '2026-12-09T14:10:00+01:00', '2026-12-09T15:25:00+01:00', 75)],
    totalDuration: 75,
    isDirect: true,
    fareOptions: createFareOptions('EE1407', { economy: 48000, premium: 80000, business: 128000 }),
    baggageAllowance: createBaggage('economy'),
    amenities: ['Refreshments', 'In-flight magazine'],
  },
  // EE1409 ENU → ABV 16:25
  {
    id: 'EE1409-2026-12-09',
    segments: [createSegment('EE1409', ENU, ABV, '2026-12-09T16:25:00+01:00', '2026-12-09T17:35:00+01:00', 70)],
    totalDuration: 70,
    isDirect: true,
    fareOptions: createFareOptions('EE1409', { economy: 42000, premium: 70000, business: 115000 }),
    baggageAllowance: createBaggage('economy'),
    amenities: ['Refreshments', 'In-flight magazine'],
  },
  // EE1405 ENU → ABV 17:45
  {
    id: 'EE1405-2026-12-09',
    segments: [createSegment('EE1405', ENU, ABV, '2026-12-09T17:45:00+01:00', '2026-12-09T18:55:00+01:00', 70)],
    totalDuration: 70,
    isDirect: true,
    fareOptions: createFareOptions('EE1405', { economy: 40000, premium: 68000, business: 110000 }),
    baggageAllowance: createBaggage('economy'),
    amenities: ['Refreshments', 'In-flight magazine'],
  },
  // EE1411 ENU → LOS 19:15
  {
    id: 'EE1411-2026-12-09',
    segments: [createSegment('EE1411', ENU, LOS, '2026-12-09T19:15:00+01:00', '2026-12-09T20:30:00+01:00', 75)],
    totalDuration: 75,
    isDirect: true,
    fareOptions: createFareOptions('EE1411', { economy: 46000, premium: 78000, business: 125000 }),
    baggageAllowance: createBaggage('economy'),
    amenities: ['Refreshments', 'In-flight magazine'],
  },
];

// Return flights (sample for return journeys)
export const mockReturnFlights: Record<string, FlightOffer[]> = {
  'ABV-ENU': [
    {
      id: 'EE1402-2026-12-10',
      segments: [createSegment('EE1402', ABV, ENU, '2026-12-10T11:00:00+01:00', '2026-12-10T12:10:00+01:00', 70)],
      totalDuration: 70,
      isDirect: true,
      fareOptions: createFareOptions('EE1402', { economy: 43000, premium: 72000, business: 118000 }),
      baggageAllowance: createBaggage('economy'),
    },
    {
      id: 'EE1404-2026-12-10',
      segments: [createSegment('EE1404', ABV, ENU, '2026-12-10T18:00:00+01:00', '2026-12-10T19:10:00+01:00', 70)],
      totalDuration: 70,
      isDirect: true,
      fareOptions: createFareOptions('EE1404', { economy: 45000, premium: 75000, business: 120000 }),
      baggageAllowance: createBaggage('economy'),
    },
  ],
  'LOS-ENU': [
    {
      id: 'EE1404-2026-12-10',
      segments: [createSegment('EE1404', LOS, ENU, '2026-12-10T11:30:00+01:00', '2026-12-10T12:45:00+01:00', 75)],
      totalDuration: 75,
      isDirect: true,
      fareOptions: createFareOptions('EE1404', { economy: 50000, premium: 82000, business: 132000 }),
      baggageAllowance: createBaggage('economy'),
    },
    {
      id: 'EE1408-2026-12-10',
      segments: [createSegment('EE1408', LOS, ENU, '2026-12-10T16:30:00+01:00', '2026-12-10T17:45:00+01:00', 75)],
      totalDuration: 75,
      isDirect: true,
      fareOptions: createFareOptions('EE1408', { economy: 48000, premium: 80000, business: 128000 }),
      baggageAllowance: createBaggage('economy'),
    },
    {
      id: 'EE1412-2026-12-10',
      segments: [createSegment('EE1412', LOS, ENU, '2026-12-10T21:00:00+01:00', '2026-12-10T22:15:00+01:00', 75)],
      totalDuration: 75,
      isDirect: true,
      fareOptions: createFareOptions('EE1412', { economy: 44000, premium: 75000, business: 120000 }),
      baggageAllowance: createBaggage('economy'),
    },
  ],
  'DLA-ENU': [
    {
      id: 'EE1491-2026-12-10',
      segments: [createSegment('EE1491', DLA, ENU, '2026-12-10T15:30:00+01:00', '2026-12-10T17:15:00+01:00', 105)],
      totalDuration: 105,
      isDirect: true,
      fareOptions: createFareOptions('EE1491', { economy: 82000, premium: 135000, business: 215000 }),
      baggageAllowance: createBaggage('economy'),
    },
  ],
};

export function getFlightsForRoute(origin: string, destination: string, date: string): FlightOffer[] {
  // For demo, return the 9 Dec schedule for any date from ENU
  if (origin === 'ENU') {
    return mockFlights.filter((f) => f.segments[0].destination.code === destination);
  }

  // Return flights
  const key = `${origin}-${destination}`;
  return mockReturnFlights[key] || [];
}

export function getFlightById(id: string): FlightOffer | undefined {
  const allFlights = [
    ...mockFlights,
    ...Object.values(mockReturnFlights).flat(),
  ];
  return allFlights.find((f) => f.id === id);
}