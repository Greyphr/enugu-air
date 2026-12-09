/**
 * Enugu Air Mock Flight Status Data
 * For Flight Status section - DEMO DATA ONLY
 */

import type { FlightStatus, FlightStatusType, Airport } from '@/types';
import { getAirportByCode } from './airports';

const ENU = getAirportByCode('ENU')!;
const LOS = getAirportByCode('LOS')!;
const ABV = getAirportByCode('ABV')!;
const DLA = getAirportByCode('DLA')!;
const KAN = getAirportByCode('KAN')!;
const PHC = getAirportByCode('PHC')!;

const statuses: FlightStatusType[] = [
  'scheduled',
  'check_in',
  'boarding',
  'departed',
  'in_air',
  'landed',
  'delayed',
  'cancelled',
  'diverted',
];

function randomStatus(): FlightStatusType {
  return statuses[Math.floor(Math.random() * statuses.length)];
}

function createStatus(flightNumber: string, origin: Airport, destination: Airport, date: string, status: FlightStatusType): FlightStatus {
  const scheduledDep = new Date(`${date}T09:00:00+01:00`);
  const scheduledArr = new Date(scheduledDep.getTime() + 75 * 60000);

  let estimatedDep: string | undefined;
  let actualDep: string | undefined;
  let estimatedArr: string | undefined;
  let actualArr: string | undefined;

  if (['departed', 'in_air', 'landed', 'delayed'].includes(status)) {
    const delay = status === 'delayed' ? Math.floor(Math.random() * 120) + 15 : Math.floor(Math.random() * 30);
    estimatedDep = new Date(scheduledDep.getTime() + delay * 60000).toISOString();
    estimatedArr = new Date(scheduledArr.getTime() + delay * 60000).toISOString();
  }

  if (['departed', 'in_air', 'landed'].includes(status)) {
    actualDep = new Date(scheduledDep.getTime() + Math.floor(Math.random() * 20) * 60000).toISOString();
  }

  if (status === 'landed') {
    actualArr = new Date(scheduledArr.getTime() + Math.floor(Math.random() * 30) * 60000).toISOString();
  }

  return {
    flightNumber,
    operatingCarrier: 'EE',
    origin,
    destination,
    scheduledDeparture: scheduledDep.toISOString(),
    estimatedDeparture: estimatedDep,
    actualDeparture: actualDep,
    scheduledArrival: scheduledArr.toISOString(),
    estimatedArrival: estimatedArr,
    actualArrival: actualArr,
    status,
    terminal: String(Math.floor(Math.random() * 3) + 1),
    gate: `${String.fromCharCode(65 + Math.floor(Math.random() * 10))}${Math.floor(Math.random() * 20) + 1}`,
    baggageClaim: status === 'landed' ? String(Math.floor(Math.random() * 4) + 1) : undefined,
    delayReason: status === 'delayed' ? 'Weather conditions at destination' : undefined,
    lastUpdated: new Date().toISOString(),
    isOperational: status !== 'cancelled',
  };
}

export const mockFlightStatuses: FlightStatus[] = [
  // Today's flights
  createStatus('EE1401', ENU, ABV, '2026-12-09', 'departed'),
  createStatus('EE1403', ENU, LOS, '2026-12-09', 'in_air'),
  createStatus('EE1490', ENU, DLA, '2026-12-09', 'scheduled'),
  createStatus('EE1407', ENU, LOS, '2026-12-09', 'scheduled'),
  createStatus('EE1409', ENU, ABV, '2026-12-09', 'scheduled'),
  createStatus('EE1405', ENU, ABV, '2026-12-09', 'scheduled'),
  createStatus('EE1411', ENU, LOS, '2026-12-09', 'scheduled'),
  // Return flights
  createStatus('EE1402', ABV, ENU, '2026-12-09', 'landed'),
  createStatus('EE1404', LOS, ENU, '2026-12-09', 'boarding'),
  createStatus('EE1408', LOS, ENU, '2026-12-09', 'scheduled'),
  createStatus('EE1412', LOS, ENU, '2026-12-09', 'delayed'),
  createStatus('EE1491', DLA, ENU, '2026-12-09', 'scheduled'),
];

export function getFlightStatus(flightNumber: string, date: string): FlightStatus | undefined {
  // Find exact match
  const exact = mockFlightStatuses.find(
    (f) => f.flightNumber === flightNumber && f.scheduledDeparture.startsWith(date)
  );
  if (exact) return exact;

  // Generate deterministic mock for other flights
  const originCode = flightNumber.startsWith('EE140') || flightNumber.startsWith('EE141') ? 'ENU' : 'LOS';
  const destCode = flightNumber.endsWith('1') || flightNumber.endsWith('3') || flightNumber.endsWith('7') || flightNumber.endsWith('9') ? 'LOS' : 'ABV';

  const origin = getAirportByCode(originCode)!;
  const destination = getAirportByCode(destCode)!;

  return createStatus(flightNumber, origin, destination, date, randomStatus());
}

export function getFlightStatusByRoute(origin: string, destination: string, date: string): FlightStatus[] {
  return mockFlightStatuses.filter(
    (f) => f.origin.code === origin && f.destination.code === destination && f.scheduledDeparture.startsWith(date)
  );
}

export function searchFlightStatus(params: { flightNumber?: string; origin?: string; destination?: string; date: string }): FlightStatus | FlightStatus[] | null {
  if (params.flightNumber) {
    return getFlightStatus(params.flightNumber, params.date) ?? null;
  }
  if (params.origin && params.destination) {
    return getFlightStatusByRoute(params.origin, params.destination, params.date);
  }
  return null;
}