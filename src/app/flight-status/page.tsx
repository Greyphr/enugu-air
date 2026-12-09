/**
 * Flight Status Page
 */

'use client';

import { useState } from 'react';
import { Plane, Calendar, MapPin, Clock, ChevronRight, AlertTriangle, CheckCircle, Loader2, Search, RefreshCw } from 'lucide-react';
import { formatTime, formatDate, formatDuration, cn } from '@/lib/utils';
import { Button, Card, Badge, Input, Skeleton } from '@/components/ui';
import { FlightStatusCard, FlightStatusSearchForm } from '@/components/flight-status/FlightStatusCard';
import { useFlightStatus } from '@/lib/hooks/useQueries';
import { airports, getAirportByCode } from '@/lib/mock-data/airports';

export default function FlightStatusPage() {
  const [searchType, setSearchType] = useState<'flight' | 'route'>('flight');
  const [flightNumber, setFlightNumber] = useState('');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [results, setResults] = useState<any>(null);
  const [searched, setSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const doSearch = async (params: { flightNumber?: string; origin?: string; destination?: string; date: string }) => {
    setIsSearching(true);
    setSearched(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    if (params.flightNumber) {
      // Mock result
      const flight = {
        flightNumber: params.flightNumber,
        operatingCarrier: 'EE',
        origin: getAirportByCode(params.flightNumber.startsWith('EE140') || params.flightNumber.startsWith('EE141') ? 'ENU' : 'LOS')!,
        destination: getAirportByCode(params.flightNumber.endsWith('1') || params.flightNumber.endsWith('3') || params.flightNumber.endsWith('7') || params.flightNumber.endsWith('9') ? 'LOS' : 'ABV')!,
        scheduledDeparture: `${params.date}T09:00:00+01:00`,
        estimatedDeparture: `${params.date}T09:15:00+01:00`,
        actualDeparture: undefined,
        scheduledArrival: `${params.date}T10:15:00+01:00`,
        estimatedArrival: `${params.date}T10:30:00+01:00`,
        actualArrival: undefined,
        status: 'scheduled' as const,
        terminal: '1',
        gate: 'A12',
        baggageClaim: undefined,
        delayReason: undefined,
        lastUpdated: new Date().toISOString(),
        isOperational: true,
      };
      setResults(flight);
    } else if (params.origin && params.destination) {
      // Route search - return multiple flights
      const flights = [
        {
          flightNumber: 'EE1403',
          operatingCarrier: 'EE',
          origin: getAirportByCode(params.origin)!,
          destination: getAirportByCode(params.destination)!,
          scheduledDeparture: `${params.date}T09:10:00+01:00`,
          estimatedDeparture: `${params.date}T09:10:00+01:00`,
          actualDeparture: undefined,
          scheduledArrival: `${params.date}T10:25:00+01:00`,
          estimatedArrival: `${params.date}T10:25:00+01:00`,
          actualArrival: undefined,
          status: 'scheduled' as const,
          terminal: '1',
          gate: 'A12',
          baggageClaim: undefined,
          delayReason: undefined,
          lastUpdated: new Date().toISOString(),
          isOperational: true,
        },
        {
          flightNumber: 'EE1407',
          operatingCarrier: 'EE',
          origin: getAirportByCode(params.origin)!,
          destination: getAirportByCode(params.destination)!,
          scheduledDeparture: `${params.date}T12:30:00+01:00`,
          estimatedDeparture: `${params.date}T12:30:00+01:00`,
          actualDeparture: undefined,
          scheduledArrival: `${params.date}T13:45:00+01:00`,
          estimatedArrival: `${params.date}T13:45:00+01:00`,
          actualArrival: undefined,
          status: 'scheduled' as const,
          terminal: '1',
          gate: 'B4',
          baggageClaim: undefined,
          delayReason: undefined,
          lastUpdated: new Date().toISOString(),
          isOperational: true,
        },
      ];
      setResults(flights);
    }

    setIsSearching(false);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchType === 'flight') {
      await doSearch({ flightNumber, date });
    } else {
      await doSearch({ origin, destination, date });
    }
  };

  return (
    <div className="section">
      <div className="container-app">
        {/* Header */}
        <div className="mb-8">
          <h1 className="heading-1 mb-2">Flight Status</h1>
          <p className="body">Track your flight in real-time. Search by flight number or route.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Search Panel */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <FlightStatusSearchForm
                onSearch={doSearch}
                initialValues={{ flightNumber, origin, destination, date }}
                isLoading={isSearching}
              />
            </Card>

            {/* Quick Links */}
            <Card className="p-6 mt-6">
              <h2 className="heading-4 mb-4">Today's Flights from Enugu</h2>
              <div className="space-y-3">
                {[
                  { flight: 'EE1401', route: 'ENU → ABV', time: '09:00', status: 'departed' },
                  { flight: 'EE1403', route: 'ENU → LOS', time: '09:10', status: 'in_air' },
                  { flight: 'EE1490', route: 'ENU → DLA', time: '12:55', status: 'scheduled' },
                  { flight: 'EE1407', route: 'ENU → LOS', time: '14:10', status: 'scheduled' },
                  { flight: 'EE1409', route: 'ENU → ABV', time: '16:25', status: 'scheduled' },
                  { flight: 'EE1405', route: 'ENU → ABV', time: '17:45', status: 'scheduled' },
                  { flight: 'EE1411', route: 'ENU → LOS', time: '19:15', status: 'scheduled' },
                ].map((f) => (
                  <button
                    key={f.flight}
                    onClick={() => {
                      setFlightNumber(f.flight);
                      doSearch({ flightNumber: f.flight, date });
                    }}
                    className="w-full text-left p-3 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-surface-900 dark:text-surface-50">{f.flight}</p>
                        <p className="text-sm text-surface-500">{f.route}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-surface-900 dark:text-surface-50">{f.time}</p>
                        <Badge variant="status" size="sm">{f.status.replace('_', ' ')}</Badge>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-2">
            {!searched ? (
              <Card className="p-12 text-center">
                <Plane className="h-16 w-16 text-surface-300 dark:text-surface-600 mx-auto mb-6" aria-hidden="true" />
                <h2 className="heading-2 mb-2">Track Your Flight</h2>
                <p className="text-surface-600 dark:text-surface-400 mb-6">
                  Enter your flight number or route above to see real-time status updates.
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-4 rounded-xl bg-surface-100 dark:bg-surface-800">
                    <p className="text-2xl font-bold text-brand-600">7</p>
                    <p className="text-sm text-surface-500">Flights Today</p>
                  </div>
                  <div className="p-4 rounded-xl bg-surface-100 dark:bg-surface-800">
                    <p className="text-2xl font-bold text-brand-600">9</p>
                    <p className="text-sm text-surface-500">Destinations</p>
                  </div>
                </div>
              </Card>
            ) : isSearching ? (
              <div className="space-y-4">
                {[1, 2].map(i => (
                  <Skeleton key={i} className="h-40 w-full rounded-2xl" />
                ))}
              </div>
            ) : results ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="heading-3">Flight Status</h2>
                  <Button variant="outline" size="sm" onClick={() => { setSearched(false); setResults(null); }}>
                    <Search className="h-4 w-4 mr-2" aria-hidden="true" />
                    New Search
                  </Button>
                </div>

                {Array.isArray(results) ? (
                  results.map((flight: any) => (
                    <FlightStatusCard key={flight.flightNumber} flight={flight} />
                  ))
                ) : (
                  <FlightStatusCard flight={results} />
                )}
              </div>
            ) : (
              <Card className="p-8 text-center">
                <AlertTriangle className="h-12 w-12 text-status-warning mx-auto mb-4" aria-hidden="true" />
                <h2 className="heading-2 mb-2">No Flight Found</h2>
                <p className="text-surface-600 dark:text-surface-400 mb-4">
                  We couldn't find a flight matching your search criteria.
                </p>
                <Button variant="outline" onClick={() => { setSearched(false); setResults(null); }}>
                  Try Again
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}