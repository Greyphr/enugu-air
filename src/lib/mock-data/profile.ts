/**
 * Enugu Air Mock Profile Data
 * For Profile section - DEMO DATA ONLY
 */

import type { UserProfile, SavedPassenger, SavedPaymentMethod, FrequentFlyerAccount, NotificationPreferences } from '@/types';

export const mockProfile: UserProfile = {
  id: 'USR-789456',
  email: 'chidi.okonkwo@example.com',
  firstName: 'Chidi',
  lastName: 'Okonkwo',
  phone: '+234 801 234 5678',
  dateOfBirth: '1985-03-15',
  nationality: 'Nigeria',
  preferredLanguage: 'en',
  preferredCurrency: 'NGN',
  marketingConsent: true,
  notificationPreferences: {
    email: true,
    sms: true,
    push: false,
    flightReminders: true,
    priceAlerts: true,
    promotions: false,
    checkInReminders: true,
  },
  savedPassengers: [
    {
      id: 'PAX-001',
      title: 'Mr',
      firstName: 'Chidi',
      lastName: 'Okonkwo',
      dateOfBirth: '1985-03-15',
      gender: 'M',
      nationality: 'Nigeria',
      documentType: 'passport',
      documentNumber: 'A12345678',
      documentExpiry: '2030-03-15',
      documentCountry: 'Nigeria',
      frequentFlyerNumber: 'EN778899',
      isDefault: true,
    },
    {
      id: 'PAX-002',
      title: 'Mrs',
      firstName: 'Ada',
      lastName: 'Okonkwo',
      dateOfBirth: '1988-07-22',
      gender: 'F',
      nationality: 'Nigeria',
      documentType: 'passport',
      documentNumber: 'A87654321',
      documentExpiry: '2029-07-22',
      documentCountry: 'Nigeria',
      isDefault: false,
    },
    {
      id: 'PAX-003',
      title: 'Mstr',
      firstName: 'Kenechukwu',
      lastName: 'Okonkwo',
      dateOfBirth: '2015-11-03',
      gender: 'M',
      nationality: 'Nigeria',
      documentType: 'passport',
      documentNumber: 'A11223344',
      documentExpiry: '2030-11-03',
      documentCountry: 'Nigeria',
      isDefault: false,
    },
  ],
  paymentMethods: [
    {
      id: 'PM-001',
      type: 'card',
      nickname: 'Visa ending in 4242',
      maskedDetails: '•••• •••• •••• 4242',
      isDefault: true,
    },
    {
      id: 'PM-002',
      type: 'bank_transfer',
      nickname: 'GTBank',
      maskedDetails: 'GTBank ••••••••1234',
      isDefault: false,
    },
  ],
  frequentFlyerAccounts: [
    {
      id: 'FF-001',
      program: 'Enugu Air SkyMiles',
      number: 'EN778899',
      tier: 'Silver',
      isDefault: true,
    },
    {
      id: 'FF-002',
      program: 'Star Alliance',
      number: 'SA445566',
      tier: 'Gold',
      isDefault: false,
    },
  ],
  createdAt: '2026-01-15T10:00:00+01:00',
  updatedAt: '2026-11-20T14:30:00+01:00',
};

export const emptyProfile: UserProfile = {
  id: '',
  email: '',
  firstName: '',
  lastName: '',
  preferredLanguage: 'en',
  preferredCurrency: 'NGN',
  marketingConsent: false,
  notificationPreferences: {
    email: true,
    sms: false,
    push: false,
    flightReminders: true,
    priceAlerts: false,
    promotions: false,
    checkInReminders: true,
  },
  savedPassengers: [],
  paymentMethods: [],
  frequentFlyerAccounts: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export function getMockProfile(): UserProfile {
  return mockProfile;
}

export function updateMockProfile(updates: Partial<UserProfile>): UserProfile {
  Object.assign(mockProfile, updates, { updatedAt: new Date().toISOString() });
  return mockProfile;
}