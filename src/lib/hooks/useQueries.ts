/**
 * React Query Hooks for Data Fetching
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { createBookingService, bookingKeys } from '@/lib/services/booking';
import type { FlightSearchParams, FlightStatusSearchParams, BookingRequest, UserProfile, Passenger } from '@/types';

// Create service instance (lazy async)
let bookingServicePromise: Promise<any> | null = null;
function getBookingService() {
  if (!bookingServicePromise) {
    bookingServicePromise = createBookingService();
  }
  return bookingServicePromise;
}

// Flight Search
export function useFlightSearch(params: FlightSearchParams | null) {
  return useQuery({
    queryKey: params ? bookingKeys.search(params) : ['booking', 'search', 'idle'],
    queryFn: async () => {
      const service = await getBookingService();
      return service.searchFlights(params!);
    },
    enabled: !!params,
    staleTime: 30000, // 30 seconds
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useFlightOffer(id: string | null) {
  return useQuery({
    queryKey: id ? bookingKeys.offer(id) : ['booking', 'offer', 'idle'],
    queryFn: async () => {
      const service = await getBookingService();
      return service.getFlightOffer(id!);
    },
    enabled: !!id,
    staleTime: 60000,
  });
}

// Trip Management
export function useTrips(email: string | null) {
  return useQuery({
    queryKey: email ? bookingKeys.trips(email) : ['booking', 'trips', 'idle'],
    queryFn: async () => {
      const service = await getBookingService();
      return service.getTrips(email!);
    },
    enabled: !!email,
    staleTime: 60000,
  });
}

export function useTrip(pnr: string | null) {
  return useQuery({
    queryKey: pnr ? bookingKeys.trip(pnr) : ['booking', 'trip', 'idle'],
    queryFn: async () => {
      const service = await getBookingService();
      return service.getTripByPnr(pnr!);
    },
    enabled: !!pnr,
    staleTime: 60000,
  });
}

// Flight Status
export function useFlightStatus(params: FlightStatusSearchParams | null) {
  return useQuery({
    queryKey: params ? bookingKeys.flightStatus(params) : ['booking', 'flightStatus', 'idle'],
    queryFn: async () => {
      const service = await getBookingService();
      return service.getFlightStatus(params!);
    },
    enabled: !!params,
    staleTime: 15000, // 15 seconds for live status
    refetchInterval: 30000, // Refetch every 30 seconds
  });
}

// Profile
export function useProfile(userId: string | null) {
  return useQuery({
    queryKey: userId ? bookingKeys.profile(userId) : ['booking', 'profile', 'idle'],
    queryFn: async () => {
      const service = await getBookingService();
      return service.getProfile(userId!);
    },
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
  });
}

// Mutations
export function useCreateBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (request: BookingRequest) => {
      const service = await getBookingService();
      return service.createBooking(request);
    },
    onSuccess: (booking) => {
      // Invalidate trips queries
      queryClient.invalidateQueries({ queryKey: ['booking', 'trips'] });
      // Store booking in cache
      queryClient.setQueryData(bookingKeys.trip(booking.pnr), booking);
    },
  });
}

export function useCancelTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (pnr: string) => {
      const service = await getBookingService();
      return service.cancelTrip(pnr);
    },
    onSuccess: (_, pnr) => {
      queryClient.invalidateQueries({ queryKey: ['booking', 'trips'] });
      queryClient.invalidateQueries({ queryKey: bookingKeys.trip(pnr) });
    },
  });
}

export function useCheckIn() {
  return useMutation({
    mutationFn: async ({ pnr, passengerIds }: { pnr: string; passengerIds: string[] }) => {
      const service = await getBookingService();
      return service.checkIn(pnr, passengerIds);
    },
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, updates }: { userId: string; updates: Partial<UserProfile> }) => {
      const service = await getBookingService();
      return service.updateProfile(userId, updates);
    },
    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({ queryKey: bookingKeys.profile(userId) });
    },
  });
}

export function useAddSavedPassenger() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, passenger }: { userId: string; passenger: Passenger }) => {
      const service = await getBookingService();
      return service.addSavedPassenger(userId, passenger);
    },
    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({ queryKey: bookingKeys.profile(userId) });
    },
  });
}

export function useRemoveSavedPassenger() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, passengerId }: { userId: string; passengerId: string }) => {
      const service = await getBookingService();
      return service.removeSavedPassenger(userId, passengerId);
    },
    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({ queryKey: bookingKeys.profile(userId) });
    },
  });
}

export function useProcessPayment() {
  return useMutation({
    mutationFn: async ({ bookingId, paymentDetails }: { bookingId: string; paymentDetails: any }) => {
      const service = await getBookingService();
      return service.processPayment(bookingId, paymentDetails);
    },
  });
}