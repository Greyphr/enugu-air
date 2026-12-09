/**
 * Enugu Air Booking Service Interface
 * Abstraction layer for mock vs real airline API
 */

import type {
  FlightSearchParams,
  FlightSearchResponse,
  FlightOffer,
  BookingRequest,
  BookingResponse,
  Trip,
  FlightStatus,
  FlightStatusSearchParams,
  UserProfile,
  Passenger,
  ContactInfo,
} from '@/types';

export interface BookingService {
  // Flight Search
  searchFlights(params: FlightSearchParams): Promise<FlightSearchResponse>;
  getFlightOffer(id: string): Promise<FlightOffer | null>;

  // Booking
  createBooking(request: BookingRequest): Promise<BookingResponse>;
  getBooking(pnr: string): Promise<BookingResponse | null>;

  // Trip Management
  getTrips(passengerEmail: string): Promise<Trip[]>;
  getTripByPnr(pnr: string): Promise<Trip | null>;
  cancelTrip(pnr: string): Promise<{ success: boolean; refundAmount?: number }>;
  modifyTrip(pnr: string, changes: Partial<BookingRequest>): Promise<BookingResponse>;

  // Check-in
  checkIn(pnr: string, passengerIds: string[]): Promise<{ boardingPassUrls: string[] }>;
  getBoardingPass(pnr: string, passengerId: string): Promise<string>;

  // Flight Status
  getFlightStatus(params: FlightStatusSearchParams): Promise<FlightStatus | FlightStatus[]>;
  subscribeToFlightStatus(flightNumber: string, date: string, callback: (status: FlightStatus) => void): () => void;

  // Profile
  getProfile(userId: string): Promise<UserProfile>;
  updateProfile(userId: string, updates: Partial<UserProfile>): Promise<UserProfile>;
  addSavedPassenger(userId: string, passenger: Passenger): Promise<Passenger>;
  removeSavedPassenger(userId: string, passengerId: string): Promise<void>;
  addPaymentMethod(userId: string, method: any): Promise<any>;
  removePaymentMethod(userId: string, methodId: string): Promise<void>;

  // Payments
  processPayment(bookingId: string, paymentDetails: any): Promise<{ success: boolean; transactionId?: string }>;
  verifyPayment(transactionId: string): Promise<{ verified: boolean; status: string }>;
}

// Service factory - returns mock or real implementation based on env
export async function createBookingService(): Promise<BookingService> {
  const useMock = process.env.NEXT_PUBLIC_USE_MOCK !== 'false';

  if (useMock) {
    const { mockBookingService } = await import('./booking.mock');
    return mockBookingService;
  }

  const { apiBookingService } = await import('./booking.api');
  return apiBookingService;
}

// React Query keys
export const bookingKeys = {
  all: ['booking'] as const,
  search: (params: FlightSearchParams) => ['booking', 'search', params] as const,
  offer: (id: string) => ['booking', 'offer', id] as const,
  trips: (email: string) => ['booking', 'trips', email] as const,
  trip: (pnr: string) => ['booking', 'trip', pnr] as const,
  flightStatus: (params: FlightStatusSearchParams) => ['booking', 'flightStatus', params] as const,
  profile: (userId: string) => ['booking', 'profile', userId] as const,
};