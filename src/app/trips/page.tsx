/**
 * My Trips Page
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plane, Calendar, MapPin, Clock, ChevronRight, Download, CreditCard, AlertCircle, CheckCircle, Search, Filter, User } from 'lucide-react';
import { formatCurrency, formatDate, formatTime, formatDuration, cn } from '@/lib/utils';
import { Button, Card, Badge, Input, Skeleton, SkeletonTripCard, Modal, ConfirmDialog } from '@/components/ui';
import { TripCard, EmptyTripsState, TripTabs } from '@/components/trips/TripCard';
import { useTrips } from '@/lib/hooks/useQueries';
import type { Trip } from '@/types';
import { useToast } from '@/components/ui/Toast';

export default function TripsPage() {
  const router = useRouter();
  const { toast, success, error } = useToast();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCancelModal, setShowCancelModal] = useState<string | null>(null);

  // In real app, get email from auth context
  const userEmail = 'chidi.okonkwo@example.com';

  const { data: trips, isLoading, refetch } = useTrips(userEmail);

  const upcomingTrips = trips?.filter((t: Trip) => {
    const firstFlight = t.flights[0];
    return firstFlight && new Date(firstFlight.departureTime) > new Date() && t.status !== 'cancelled';
  }) || [];

  const pastTrips = trips?.filter((t: Trip) => {
    const lastFlight = t.flights[t.flights.length - 1];
    return lastFlight && (new Date(lastFlight.arrivalTime) < new Date() || t.status === 'cancelled');
  }) || [];

  const filteredTrips = activeTab === 'upcoming' ? upcomingTrips : pastTrips;

  const handleCheckIn = async (pnr: string) => {
    success('Check-in', 'Redirecting to check-in...');
    router.push(`/checkin/${pnr}`);
  };

  const handleCancel = (pnr: string) => {
    setShowCancelModal(pnr);
  };

  const handleCancelConfirm = async (pnr: string) => {
    try {
      // In real app, call cancel API
      success('Cancelled', 'Your booking has been cancelled');
      setShowCancelModal(null);
      refetch();
    } catch (err) {
      error('Error', 'Failed to cancel booking');
    }
  };

  const handleViewDetails = (pnr: string) => {
    router.push(`/trips/${pnr}`);
  };

  if (isLoading) {
    return (
      <div className="section">
        <div className="container-app">
          <div className="mb-8">
            <h1 className="heading-1 mb-2">My Trips</h1>
            <p className="body">Manage your upcoming and past journeys</p>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <SkeletonTripCard key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container-app">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="heading-1 mb-2">My Trips</h1>
              <p className="body">Manage your upcoming and past journeys with Enugu Air</p>
            </div>
            <Button onClick={() => router.push('/book')}>
              <Plane className="h-4 w-4 mr-2" aria-hidden="true" />
              Book New Flight
            </Button>
          </div>

          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-surface-400" aria-hidden="true" />
            <input
              type="text"
              placeholder="Search by PNR, destination, date..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10"
            />
          </div>
        </div>

        {/* Tabs */}
        <TripTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          upcomingCount={upcomingTrips.length}
          pastCount={pastTrips.length}
        />

        {/* Trips List */}
        <div className="mt-6 space-y-4">
          {filteredTrips.length === 0 ? (
            <EmptyTripsState onBookFlight={() => router.push('/book')} />
          ) : (
            filteredTrips.map((trip: Trip) => (
              <TripCard
                key={trip.pnr}
                trip={trip}
                onViewDetails={handleViewDetails}
                onCheckIn={handleCheckIn}
                onCancel={handleCancel}
                onModify={(pnr) => router.push(`/trips/${pnr}/modify`)}
              />
            ))
          )}
        </div>

        {/* Cancel Modal */}
        <ConfirmDialog
          isOpen={!!showCancelModal}
          onClose={() => setShowCancelModal(null)}
          onConfirm={() => handleCancelConfirm(showCancelModal!)}
          title="Cancel Booking"
          message={`Are you sure you want to cancel booking ${showCancelModal}? This action cannot be undone.`}
          confirmText="Cancel Booking"
          cancelText="Keep Booking"
          variant="danger"
        />
      </div>
    </div>
  );
}