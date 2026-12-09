/**
 * Form Validators using Zod
 */

import { z } from 'zod';

// Passenger schema
export const passengerSchema = z.object({
  title: z.enum(['Mr', 'Mrs', 'Ms', 'Miss', 'Dr', 'Mstr', 'Mlle']),
  firstName: z.string().min(1, 'First name is required').max(50),
  middleName: z.string().max(50).optional(),
  lastName: z.string().min(1, 'Last name is required').max(50),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format (YYYY-MM-DD)'),
  gender: z.enum(['M', 'F', 'X']),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number too short').max(20),
  nationality: z.string().min(2, 'Nationality is required'),
  documentType: z.enum(['passport', 'national_id', 'drivers_license']).optional(),
  documentNumber: z.string().optional(),
  documentExpiry: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  documentCountry: z.string().optional(),
  frequentFlyerNumber: z.string().optional(),
  specialRequests: z.array(z.string()).optional(),
  isLeadPassenger: z.boolean().optional(),
});

export type PassengerFormData = z.infer<typeof passengerSchema>;

// Contact schema
export const contactSchema = z.object({
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number too short').max(20),
  countryCode: z.string().min(1, 'Country code required'),
});

export type ContactFormData = z.infer<typeof contactSchema>;

// Flight search schema
export const flightSearchSchema = z.object({
  origin: z.string().min(3, 'Select departure airport').max(3),
  destination: z.string().min(3, 'Select arrival airport').max(3),
  departureDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Select departure date'),
  returnDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  passengers: z.object({
    adults: z.number().min(1).max(9),
    children: z.number().min(0).max(8),
    infants: z.number().min(0).max(8),
  }),
  cabinClass: z.enum(['economy', 'premium', 'business', 'first']),
  tripType: z.enum(['one-way', 'return', 'multi-city']),
});

export type FlightSearchFormData = z.infer<typeof flightSearchSchema>;

// Flight status search schema
export const flightStatusSearchSchema = z.object({
  flightNumber: z.string().optional(),
  origin: z.string().max(3).optional(),
  destination: z.string().max(3).optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Select date'),
}).refine(
  (data) => data.flightNumber || (data.origin && data.destination),
  { message: 'Provide flight number OR route', path: ['flightNumber'] }
);

export type FlightStatusSearchFormData = z.infer<typeof flightStatusSearchSchema>;

// Profile schema
export const profileSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(50),
  lastName: z.string().min(1, 'Last name is required').max(50),
  phone: z.string().max(20).optional(),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  nationality: z.string().max(50).optional(),
  preferredLanguage: z.string().min(2).max(5),
  preferredCurrency: z.string().length(3),
  marketingConsent: z.boolean(),
  notificationPreferences: z.object({
    email: z.boolean(),
    sms: z.boolean(),
    push: z.boolean(),
    flightReminders: z.boolean(),
    priceAlerts: z.boolean(),
    promotions: z.boolean(),
    checkInReminders: z.boolean(),
  }),
});

export type ProfileFormData = z.infer<typeof profileSchema>;

// Saved passenger schema
export const savedPassengerSchema = passengerSchema.extend({
  id: z.string().optional(),
  isDefault: z.boolean().optional(),
});

export type SavedPassengerFormData = z.infer<typeof savedPassengerSchema>;

// Login/Register schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  rememberMe: z.boolean().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = loginSchema
  .extend({
    firstName: z.string().min(1, 'First name is required').max(50),
    lastName: z.string().min(1, 'Last name is required').max(50),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;

// Payment schema (mock)
export const paymentSchema = z.object({
  method: z.enum(['card', 'bank_transfer', 'ussd', 'wallet']),
  cardNumber: z.string().regex(/^\d{16}$/, 'Invalid card number').optional(),
  cardExpiry: z.string().regex(/^\d{2}\/\d{2}$/, 'Invalid expiry (MM/YY)').optional(),
  cardCvv: z.string().regex(/^\d{3,4}$/, 'Invalid CVV').optional(),
  cardName: z.string().min(1, 'Cardholder name required').optional(),
  bankCode: z.string().optional(),
  accountNumber: z.string().optional(),
  ussdCode: z.string().optional(),
  walletProvider: z.string().optional(),
});

export type PaymentFormData = z.infer<typeof paymentSchema>;

// Validation helpers
export function validatePassenger(data: unknown): PassengerFormData {
  return passengerSchema.parse(data);
}

export function validateContact(data: unknown): ContactFormData {
  return contactSchema.parse(data);
}

export function validateFlightSearch(data: unknown): FlightSearchFormData {
  return flightSearchSchema.parse(data);
}

export function validateProfile(data: unknown): ProfileFormData {
  return profileSchema.parse(data);
}

export function validatePayment(data: unknown): PaymentFormData {
  return paymentSchema.parse(data);
}