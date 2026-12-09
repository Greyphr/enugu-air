/**
 * Booking Flow Hook
 * Manages the multi-step booking journey state
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type {
  FlightSearchParams,
  FlightOffer,
  FareOption,
  Passenger,
  ContactInfo,
  BookingResponse,
  BookingStep,
  CabinClass,
} from '@/types';

interface BookingState {
  // Search
  searchParams: FlightSearchParams | null;
  searchResults: FlightOffer[];
  selectedOffer: FlightOffer | null;
  selectedFare: FareOption | null;

  // Passenger Info
  passengers: Passenger[];
  contact: ContactInfo | null;

  // Extras
  optionalServices: string[];

  // Payment & Confirmation
  paymentInfo: any;
  bookingResponse: BookingResponse | null;

  // Flow Control
  currentStep: BookingStep;
  errors: Record<string, string>;
  isLoading: boolean;

  // Actions
  setSearchParams: (params: FlightSearchParams) => void;
  setSearchResults: (results: FlightOffer[]) => void;
  selectOffer: (offer: FlightOffer) => void;
  selectFare: (fare: FareOption) => void;
  setPassengers: (passengers: Passenger[]) => void;
  updatePassenger: (index: number, data: Partial<Passenger>) => void;
  setContact: (contact: ContactInfo) => void;
  toggleOptionalService: (serviceCode: string) => void;
  setPaymentInfo: (info: any) => void;
  setBookingResponse: (response: BookingResponse) => void;
  setStep: (step: BookingStep) => void;
  setError: (key: string, error: string) => void;
  clearError: (key: string) => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
  canProceed: () => boolean;
}

const initialSearchParams: FlightSearchParams = {
  origin: 'ENU',
  destination: 'LOS',
  departureDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  returnDate: undefined,
  passengers: { adults: 1, children: 0, infants: 0 },
  cabinClass: 'economy',
  tripType: 'one-way',
};

const initialState = {
  searchParams: initialSearchParams,
  searchResults: [],
  selectedOffer: null,
  selectedFare: null,
  passengers: [],
  contact: null,
  optionalServices: [],
  paymentInfo: null,
  bookingResponse: null,
  currentStep: 'search' as BookingStep,
  errors: {},
  isLoading: false,
};

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      ...initialState,

      setSearchParams: (params) => set({ searchParams: params, currentStep: 'search' }),
      setSearchResults: (results) => set({ searchResults: results, currentStep: 'results' }),
      selectOffer: (offer) => set({ selectedOffer: offer, selectedFare: null, currentStep: 'passengers' }),
      selectFare: (fare) => set({ selectedFare: fare }),
      setPassengers: (passengers) => set({ passengers, currentStep: 'summary' }),
      updatePassenger: (index, data) =>
        set((state) => ({
          passengers: state.passengers.map((p, i) => (i === index ? { ...p, ...data } : p)),
        })),
      setContact: (contact) => set({ contact }),
      toggleOptionalService: (serviceCode) =>
        set((state) => ({
          optionalServices: state.optionalServices.includes(serviceCode)
            ? state.optionalServices.filter((s) => s !== serviceCode)
            : [...state.optionalServices, serviceCode],
        })),
      setPaymentInfo: (info) => set({ paymentInfo: info, currentStep: 'confirmation' }),
      setBookingResponse: (response) => set({ bookingResponse: response, currentStep: 'confirmation' }),
      setStep: (step) => set({ currentStep: step }),
      setError: (key, error) => set((state) => ({ errors: { ...state.errors, [key]: error } })),
      clearError: (key) =>
        set((state) => {
          const { [key]: _, ...rest } = state.errors;
          return { errors: rest };
        }),
      setLoading: (isLoading) => set({ isLoading }),
      reset: () => set(initialState),
      canProceed: () => {
        const state = get();
        switch (state.currentStep) {
          case 'search':
            return !!state.searchParams;
          case 'results':
            return !!state.selectedOffer && !!state.selectedFare;
          case 'passengers':
            return state.passengers.length > 0 && state.passengers.every((p) => p.firstName && p.lastName && p.email);
          case 'summary':
            return !!state.contact;
          case 'payment':
            return !!state.paymentInfo;
          default:
            return false;
        }
      },
    }),
    {
      name: 'enugu-air-booking',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        searchParams: state.searchParams,
        selectedOffer: state.selectedOffer,
        selectedFare: state.selectedFare,
        passengers: state.passengers,
        contact: state.contact,
        optionalServices: state.optionalServices,
        currentStep: state.currentStep,
      }),
    }
  )
);

// Hook for accessing booking store with TypeScript support
export function useBooking() {
  return useBookingStore();
}