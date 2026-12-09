/**
 * Enugu Air Airport Data
 * Based on published network destinations
 */

import type { Airport } from '@/types';

export type { Airport };

export const airports: Airport[] = [
  {
    code: 'ENU',
    name: 'Akanu Ibiam International Airport',
    city: 'Enugu',
    country: 'Nigeria',
    timezone: 'Africa/Lagos',
    isHub: true,
  },
  {
    code: 'LOS',
    name: 'Murtala Muhammed International Airport',
    city: 'Lagos',
    country: 'Nigeria',
    timezone: 'Africa/Lagos',
  },
  {
    code: 'ABV',
    name: 'Nnamdi Azikiwe International Airport',
    city: 'Abuja',
    country: 'Nigeria',
    timezone: 'Africa/Lagos',
  },
  {
    code: 'KAN',
    name: 'Mallam Aminu Kano International Airport',
    city: 'Kano',
    country: 'Nigeria',
    timezone: 'Africa/Lagos',
  },
  {
    code: 'QRW',
    name: 'Warri Airport',
    city: 'Warri',
    country: 'Nigeria',
    timezone: 'Africa/Lagos',
  },
  {
    code: 'BNI',
    name: 'Benin Airport',
    city: 'Benin City',
    country: 'Nigeria',
    timezone: 'Africa/Lagos',
  },
  {
    code: 'ABB',
    name: 'Asaba International Airport',
    city: 'Asaba',
    country: 'Nigeria',
    timezone: 'Africa/Lagos',
  },
  {
    code: 'QOW',
    name: 'Sam Mbakwe International Cargo Airport',
    city: 'Owerri',
    country: 'Nigeria',
    timezone: 'Africa/Lagos',
  },
  {
    code: 'PHC',
    name: 'Port Harcourt International Airport',
    city: 'Port Harcourt',
    country: 'Nigeria',
    timezone: 'Africa/Lagos',
  },
  {
    code: 'DLA',
    name: 'Douala International Airport',
    city: 'Douala',
    country: 'Cameroon',
    timezone: 'Africa/Douala',
  },
];

export const popularDestinations = ['LOS', 'ABV', 'KAN', 'PHC', 'DLA'];

export const domesticAirports = airports.filter((a) => a.country === 'Nigeria');
export const internationalAirports = airports.filter((a) => a.country !== 'Nigeria');

export function getAirportByCode(code: string): Airport | undefined {
  return airports.find((a) => a.code === code);
}

export function getAirportName(code: string): string {
  return getAirportByCode(code)?.name ?? code;
}

export function getAirportCity(code: string): string {
  return getAirportByCode(code)?.city ?? code;
}

export function searchAirports(query: string): Airport[] {
  const lowerQuery = query.toLowerCase();
  return airports.filter(
    (a) =>
      a.code.toLowerCase().includes(lowerQuery) ||
      a.name.toLowerCase().includes(lowerQuery) ||
      a.city.toLowerCase().includes(lowerQuery) ||
      a.country.toLowerCase().includes(lowerQuery)
  );
}