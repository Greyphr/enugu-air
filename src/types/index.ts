/**
 * Enugu Air Type Definitions
 * Core types for the passenger application
 */

// ============================================
// Airline & Airport Types
// ============================================

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  timezone: string;
  isHub?: boolean;
}

export interface Route {
  origin: string; // airport code
  destination: string; // airport code
  operatingDays: number[]; // 0-6 (Sun-Sat)
  frequency: 'daily' | 'weekly' | 'seasonal';
  isActive: boolean;
  notes?: string;
}

// ============================================
// Flight Types
// ============================================

export type CabinClass = 'economy' | 'premium' | 'business' | 'first';

export interface FlightSegment {
  flightNumber: string;
  marketingCarrier: string;
  operatingCarrier?: string;
  aircraft?: string;
  origin: Airport;
  destination: Airport;
  departureTime: string; // ISO 8601 local time at origin
  arrivalTime: string; // ISO 8601 local time at destination
  duration: number; // minutes
  isDirect: boolean;
  stops?: FlightStop[];
}

export interface FlightStop {
  airport: Airport;
  arrivalTime: string;
  departureTime: string;
  duration: number; // minutes
}

export interface FlightOffer {
  id: string;
  segments: FlightSegment[];
  totalDuration: number; // minutes
  isDirect: boolean;
  fareOptions: FareOption[];
  baggageAllowance: BaggageAllowance;
  amenities?: string[];
  fareRules?: FareRules;
}

export interface FareOption {
  code: string;
  name: string;
  cabinClass: CabinClass;
  price: PriceBreakdown;
  availability: number;
  restrictions: FareRestriction[];
  includedServices: string[];
  optionalServices: OptionalService[];
}

export interface PriceBreakdown {
  baseFare: number;
  taxes: number;
  fees: number;
  total: number;
  currency: string;
}

export interface FareRestriction {
  type: 'change' | 'cancel' | 'refund' | 'baggage' | 'seat' | 'other';
  description: string;
  penalty?: number;
  currency?: string;
}

export interface OptionalService {
  code: string;
  name: string;
  description: string;
  price: number;
  currency: string;
}

export interface FareRules {
  changeAllowed: boolean;
  cancelAllowed: boolean;
  refundable: boolean;
  changeFee?: number;
  cancelFee?: number;
  advancePurchaseDays?: number;
  minimumStayDays?: number;
  maximumStayDays?: number;
}

export interface BaggageAllowance {
  carryOn: BaggagePiece;
  checked: BaggagePiece[];
}

export interface BaggagePiece {
  count: number;
  weightKg: number;
  dimensionsCm?: { length: number; width: number; height: number };
  description?: string;
}

// ============================================
// Booking Types
// ============================================

export interface Passenger {
  id?: string;
  title: Title;
  firstName: string;
  middleName?: string;
  lastName: string;
  dateOfBirth: string; // ISO date
  gender: 'M' | 'F' | 'X';
  email: string;
  phone: string;
  nationality: string;
  documentType?: DocumentType;
  documentNumber?: string;
  documentExpiry?: string;
  documentCountry?: string;
  frequentFlyerNumber?: string;
  specialRequests?: string[];
  isLeadPassenger?: boolean;
}

export type Title = 'Mr' | 'Mrs' | 'Ms' | 'Miss' | 'Dr' | 'Mstr' | 'Mlle';

export type DocumentType = 'passport' | 'national_id' | 'drivers_license';

export interface ContactInfo {
  email: string;
  phone: string;
  countryCode: string;
}

export interface BookingRequest {
  flightOfferId: string;
  selectedFareCode: string;
  passengers: Passenger[];
  contact: ContactInfo;
  specialRequests?: string;
  optionalServices?: string[]; // service codes
}

export interface BookingResponse {
  pnr: string;
  bookingReference: string;
  status: BookingStatus;
  flights: BookedFlight[];
  passengers: BookedPassenger[];
  payment: PaymentInfo;
  totalPrice: PriceBreakdown;
  issuedAt: string;
  expiresAt?: string;
}

export interface BookedFlight {
  flightNumber: string;
  origin: Airport;
  destination: Airport;
  departureTime: string;
  arrivalTime: string;
  cabinClass: CabinClass;
  fareCode: string;
  seat?: string;
  baggage: BaggageAllowance;
  aircraft?: string;
  duration?: number; // in minutes
  gate?: string;
}

export interface BookedPassenger {
  id: string;
  name: string;
  frequentFlyerNumber?: string;
}

export interface PaymentInfo {
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  amount: number;
  currency: string;
  paidAt?: string;
}

export type PaymentMethod = 'card' | 'bank_transfer' | 'ussd' | 'wallet' | 'other';

export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded' | 'cancelled';

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'ticketed'
  | 'cancelled'
  | 'expired'
  | 'modified'
  | 'checkin_open'
  | 'checked_in'
  | 'completed'
  | 'no_show';

// ============================================
// Trip Management Types
// ============================================

export interface Trip {
  pnr: string;
  bookingReference: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
  passengers: TripPassenger[];
  flights: TripFlight[];
  totalPrice: PriceBreakdown;
  paymentStatus: PaymentStatus;
  checkInAvailable: boolean;
  checkInUrl?: string;
  canModify: boolean;
  canCancel: boolean;
  supportContact?: string;
}

export interface TripPassenger {
  id: string;
  name: string;
  frequentFlyerNumber?: string;
}

export interface TripFlight {
  flightNumber: string;
  origin: Airport;
  destination: Airport;
  departureTime: string;
  arrivalTime: string;
  cabinClass: CabinClass;
  status: FlightStatusType;
  gate?: string;
  terminal?: string;
  seat?: string;
  baggage: BaggageAllowance;
  checkInStatus?: CheckInStatus;
  boardingPassUrl?: string;
}

export type CheckInStatus = 'not_available' | 'available' | 'checked_in' | 'boarded';

// ============================================
// Flight Status Types
// ============================================

export type FlightStatusType =
  | 'scheduled'
  | 'check_in'
  | 'boarding'
  | 'departed'
  | 'in_air'
  | 'landed'
  | 'delayed'
  | 'cancelled'
  | 'diverted'
  | 'unknown';

export interface FlightStatus {
  flightNumber: string;
  operatingCarrier: string;
  origin: Airport;
  destination: Airport;
  scheduledDeparture: string;
  estimatedDeparture?: string;
  actualDeparture?: string;
  scheduledArrival: string;
  estimatedArrival?: string;
  actualArrival?: string;
  status: FlightStatusType;
  terminal?: string;
  gate?: string;
  baggageClaim?: string;
  delayReason?: string;
  lastUpdated: string;
  isOperational: boolean;
}

export interface FlightStatusSearchParams {
  flightNumber?: string;
  origin?: string;
  destination?: string;
  date: string; // ISO date
}

// ============================================
// Search Types
// ============================================

export interface FlightSearchParams {
  origin: string;
  destination: string;
  departureDate: string; // ISO date
  returnDate?: string; // ISO date
  passengers: PassengerCount;
  cabinClass: CabinClass;
  tripType: 'one-way' | 'return' | 'multi-city';
}

export interface PassengerCount {
  adults: number;
  children: number;
  infants: number;
}

export interface FlightSearchResponse {
  offers: FlightOffer[];
  searchId: string;
  searchedAt: string;
  currency: string;
}

// ============================================
// Profile Types
// ============================================

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  dateOfBirth?: string;
  nationality?: string;
  preferredLanguage: string;
  preferredCurrency: string;
  marketingConsent: boolean;
  notificationPreferences: NotificationPreferences;
  savedPassengers: SavedPassenger[];
  paymentMethods: SavedPaymentMethod[];
  frequentFlyerAccounts: FrequentFlyerAccount[];
  createdAt: string;
  updatedAt: string;
}

export interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  push: boolean;
  flightReminders: boolean;
  priceAlerts: boolean;
  promotions: boolean;
  checkInReminders: boolean;
}

export interface SavedPassenger {
  id: string;
  title: Title;
  firstName: string;
  middleName?: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'M' | 'F' | 'X';
  nationality: string;
  documentType?: DocumentType;
  documentNumber?: string;
  documentExpiry?: string;
  documentCountry?: string;
  frequentFlyerNumber?: string;
  isDefault?: boolean;
}

export interface SavedPaymentMethod {
  id: string;
  type: PaymentMethod;
  nickname: string;
  maskedDetails: string;
  isDefault: boolean;
}

export interface FrequentFlyerAccount {
  id: string;
  program: string;
  number: string;
  tier?: string;
  isDefault: boolean;
}

// ============================================
// API Response Types
// ============================================

export interface ApiResponse<T> {
  data: T | null;
  error: ApiError | null;
  meta?: ResponseMeta;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

export interface ResponseMeta {
  requestId: string;
  timestamp: string;
  version: string;
}

// ============================================
// UI State Types
// ============================================

export interface BookingFlowState {
  step: BookingStep;
  searchParams: FlightSearchParams | null;
  selectedOffer: FlightOffer | null;
  selectedFare: FareOption | null;
  passengers: Passenger[];
  contact: ContactInfo | null;
  optionalServices: string[];
  payment: PaymentInfo | null;
  bookingResponse: BookingResponse | null;
  errors: Record<string, string>;
}

export type BookingStep =
  | 'search'
  | 'results'
  | 'passengers'
  | 'summary'
  | 'payment'
  | 'confirmation'
  | 'error';

export interface FlightStatusState {
  searchParams: FlightStatusSearchParams | null;
  results: FlightStatus | null;
  history: FlightStatusSearchParams[];
}