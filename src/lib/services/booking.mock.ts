/**
 * Enugu Air Mock Booking Service
 * DEMO IMPLEMENTATION - Replace with real API integration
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
import {
  getFlightsForRoute,
  getFlightById,
  mockFlights,
} from '@/lib/mock-data/flights';
import { getUpcomingTrips, getPastTrips, getTripByPnr } from '@/lib/mock-data/trips';
import { searchFlightStatus } from '@/lib/mock-data/flight-status';
import { getMockProfile, updateMockProfile } from '@/lib/mock-data/profile';

// Simple UUID generator for demo
function generateId(prefix: string = ''): string {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`;
}

function generatePNR(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const mockBookingService: BookingService = {
  // Flight Search
  async searchFlights(params: FlightSearchParams): Promise<FlightSearchResponse> {
    await delay(800); // Simulate network latency

    const outboundFlights = getFlightsForRoute(params.origin, params.destination, params.departureDate);

    let returnFlights: FlightOffer[] = [];
    if (params.tripType === 'return' && params.returnDate) {
      returnFlights = getFlightsForRoute(params.destination, params.origin, params.returnDate);
    }

    // Combine outbound and return for round-trip display
    const offers = [...outboundFlights, ...returnFlights];

    return {
      offers,
      searchId: generateId('SEARCH-'),
      searchedAt: new Date().toISOString(),
      currency: 'NGN',
    };
  },

  async getFlightOffer(id: string): Promise<FlightOffer | null> {
    await delay(200);
    return getFlightById(id) || null;
  },

  // Booking
  async createBooking(request: BookingRequest): Promise<BookingResponse> {
    await delay(1500); // Simulate booking processing

    const offer = await this.getFlightOffer(request.flightOfferId);
    if (!offer) {
      throw new Error('Flight offer not found');
    }

    const fare = offer.fareOptions.find((f) => f.code === request.selectedFareCode);
    if (!fare) {
      throw new Error('Fare option not found');
    }

    // Calculate total price for all passengers
    const passengerCount = request.passengers.length;
    const total = fare.price.total * passengerCount;

    const pnr = generatePNR();
    const bookingRef = `EE-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${pnr}`;

    const response: BookingResponse = {
      pnr,
      bookingReference: bookingRef,
      status: 'confirmed',
      flights: offer.segments.map((seg, idx) => ({
        flightNumber: seg.flightNumber,
        origin: seg.origin,
        destination: seg.destination,
        departureTime: seg.departureTime,
        arrivalTime: seg.arrivalTime,
        cabinClass: fare.cabinClass,
        fareCode: fare.code,
        seat: `${Math.floor(Math.random() * 30) + 1}${['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)]}`,
        baggage: offer.baggageAllowance,
      })),
      passengers: request.passengers.map((p, idx) => ({
        id: `PAX-${idx + 1}`,
        name: `${p.title} ${p.firstName} ${p.lastName}`,
        frequentFlyerNumber: p.frequentFlyerNumber,
      })),
      payment: {
        method: 'card',
        status: 'completed',
        transactionId: generateId('TXN-'),
        amount: total,
        currency: 'NGN',
        paidAt: new Date().toISOString(),
      },
      totalPrice: {
        baseFare: fare.price.baseFare * passengerCount,
        taxes: fare.price.taxes * passengerCount,
        fees: fare.price.fees * passengerCount,
        total,
        currency: 'NGN',
      },
      issuedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    };

    return response;
  },

  async getBooking(pnr: string): Promise<BookingResponse | null> {
    await delay(300);
    // In mock, we don't store bookings, return null
    return null;
  },

  // Trip Management
  async getTrips(passengerEmail: string): Promise<Trip[]> {
    await delay(500);
    const upcoming = getUpcomingTrips();
    const past = getPastTrips();
    return [...upcoming, ...past];
  },

  async getTripByPnr(pnr: string): Promise<Trip | null> {
    await delay(300);
    return getTripByPnr(pnr) || null;
  },

  async cancelTrip(pnr: string): Promise<{ success: boolean; refundAmount?: number }> {
    await delay(1000);
    const trip = getTripByPnr(pnr);
    if (!trip) return { success: false };

    // Simple refund logic
    const refundable = trip.status === 'confirmed' && trip.paymentStatus === 'completed';
    return {
      success: true,
      refundAmount: refundable ? trip.totalPrice.total * 0.7 : 0,
    };
  },

  async modifyTrip(pnr: string, changes: Partial<BookingRequest>): Promise<BookingResponse> {
    await delay(1500);
    throw new Error('Modify not implemented in mock');
  },

  // Check-in
  async checkIn(pnr: string, passengerIds: string[]): Promise<{ boardingPassUrls: string[] }> {
    await delay(1000);
    return {
      boardingPassUrls: passengerIds.map((id) => `/boarding-pass/${pnr}/${id}`),
    };
  },

  async getBoardingPass(pnr: string, passengerId: string): Promise<string> {
    await delay(300);
    return `/boarding-pass/${pnr}/${passengerId}`;
  },

  // Flight Status
  async getFlightStatus(params: FlightStatusSearchParams): Promise<FlightStatus | FlightStatus[]> {
    await delay(400);
    const result = searchFlightStatus(params);
    return result || { flightNumber: '', operatingCarrier: '', origin: { code: '', name: '', city: '', country: '', timezone: '' }, destination: { code: '', name: '', city: '', country: '', timezone: '' }, scheduledDeparture: '', scheduledArrival: '', status: 'unknown', lastUpdated: new Date().toISOString(), isOperational: false };
  },

  subscribeToFlightStatus(flightNumber: string, date: string, callback: (status: FlightStatus) => void): () => void {
    // Mock subscription - in real app, this would be WebSocket/SSE
    const interval = setInterval(async () => {
      const status = await this.getFlightStatus({ flightNumber, date });
      if (Array.isArray(status)) {
        callback(status[0]);
      } else {
        callback(status);
      }
    }, 30000);

    return () => clearInterval(interval);
  },

  // Profile
  async getProfile(userId: string): Promise<UserProfile> {
    await delay(300);
    return getMockProfile();
  },

  async updateProfile(userId: string, updates: Partial<UserProfile>): Promise<UserProfile> {
    await delay(500);
    return updateMockProfile(updates);
  },

  async addSavedPassenger(userId: string, passenger: Passenger): Promise<Passenger> {
    await delay(400);
    const newPassenger = { ...passenger, id: generateId('PAX-') };
    // In real app, this would persist to backend
    return newPassenger;
  },

  async removeSavedPassenger(userId: string, passengerId: string): Promise<void> {
    await delay(300);
    // In real app, this would delete from backend
  },

  async addPaymentMethod(userId: string, method: any): Promise<any> {
    await delay(500);
    return { ...method, id: generateId('PM-') };
  },

  async removePaymentMethod(userId: string, methodId: string): Promise<void> {
    await delay(300);
  },

  // Payments
  async processPayment(bookingId: string, paymentDetails: any): Promise<{ success: boolean; transactionId?: string }> {
    await delay(2000);
    // Simulate payment processing
    return {
      success: true,
      transactionId: generateId('TXN-'),
    };
  },

  async verifyPayment(transactionId: string): Promise<{ verified: boolean; status: string }> {
    await delay(300);
    return { verified: true, status: 'completed' };
  },
};