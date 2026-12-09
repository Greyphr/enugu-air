/**
 * Enugu Air Real API Booking Service
 * STUB - To be implemented when airline API credentials are available
 */

import type { BookingService } from './booking';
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
} from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.enuguairlines.ng/v1';
const API_KEY = process.env.NEXT_PUBLIC_API_KEY;

async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }

  return response.json();
}

export const apiBookingService: BookingService = {
  // Flight Search
  async searchFlights(params: FlightSearchParams): Promise<FlightSearchResponse> {
    // TODO: Implement real API call
    // const response = await fetchApi<FlightSearchResponse>('/flights/search', {
    //   method: 'POST',
    //   body: JSON.stringify(params),
    // });
    // return response;
    throw new Error('Real API not configured. Set NEXT_PUBLIC_USE_MOCK=false and provide API credentials.');
  },

  async getFlightOffer(id: string): Promise<FlightOffer | null> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  // Booking
  async createBooking(request: BookingRequest): Promise<BookingResponse> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  async getBooking(pnr: string): Promise<BookingResponse | null> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  // Trip Management
  async getTrips(passengerEmail: string): Promise<Trip[]> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  async getTripByPnr(pnr: string): Promise<Trip | null> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  async cancelTrip(pnr: string): Promise<{ success: boolean; refundAmount?: number }> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  async modifyTrip(pnr: string, changes: Partial<BookingRequest>): Promise<BookingResponse> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  // Check-in
  async checkIn(pnr: string, passengerIds: string[]): Promise<{ boardingPassUrls: string[] }> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  async getBoardingPass(pnr: string, passengerId: string): Promise<string> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  // Flight Status
  async getFlightStatus(params: FlightStatusSearchParams): Promise<FlightStatus | FlightStatus[]> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  subscribeToFlightStatus(flightNumber: string, date: string, callback: (status: FlightStatus) => void): () => void {
    // TODO: Implement WebSocket/SSE subscription
    console.warn('Real-time flight status not configured');
    return () => {};
  },

  // Profile
  async getProfile(userId: string): Promise<UserProfile> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  async updateProfile(userId: string, updates: Partial<UserProfile>): Promise<UserProfile> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  async addSavedPassenger(userId: string, passenger: Passenger): Promise<Passenger> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  async removeSavedPassenger(userId: string, passengerId: string): Promise<void> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  async addPaymentMethod(userId: string, method: any): Promise<any> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  async removePaymentMethod(userId: string, methodId: string): Promise<void> {
    // TODO: Implement real API call
    throw new Error('Real API not configured');
  },

  // Payments
  async processPayment(bookingId: string, paymentDetails: any): Promise<{ success: boolean; transactionId?: string }> {
    // TODO: Implement real payment provider integration
    throw new Error('Real API not configured');
  },

  async verifyPayment(transactionId: string): Promise<{ verified: boolean; status: string }> {
    // TODO: Implement real payment verification
    throw new Error('Real API not configured');
  },
};