/**
 * Book Flights Page - Step 3: Passenger Information
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, Phone, Calendar, Shield, ChevronRight, AlertCircle, CheckCircle, Plane } from 'lucide-react';
import { formatCurrency, cn } from '@/lib/utils';
import { Button, Input, Select, Card, Badge, Modal } from '@/components/ui';
import { useBookingStore } from '@/lib/hooks/useBooking';
import { useCreateBooking } from '@/lib/hooks/useQueries';
import { passengerSchema, contactSchema, type PassengerFormData, type ContactFormData } from '@/lib/validators';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const TITLES = [
  { value: 'Mr', label: 'Mr' },
  { value: 'Mrs', label: 'Mrs' },
  { value: 'Ms', label: 'Ms' },
  { value: 'Miss', label: 'Miss' },
  { value: 'Dr', label: 'Dr' },
  { value: 'Mstr', label: 'Mstr' },
  { value: 'Mlle', label: 'Mlle' },
];

const NATIONALITIES = [
  'Nigeria', 'Ghana', 'Cameroon', 'South Africa', 'Kenya', 'Egypt', 'United Kingdom', 'United States', 'Canada', 'Other',
];

const DOCUMENT_TYPES = [
  { value: 'passport', label: 'Passport' },
  { value: 'national_id', label: 'National ID' },
  { value: 'drivers_license', label: "Driver's License" },
];

const passengerWithContactSchema = z.object({
  passengers: z.array(passengerSchema),
  contact: contactSchema,
});

type PassengerFormValues = z.infer<typeof passengerWithContactSchema>;

export default function BookPassengersPage() {
  const router = useRouter();
  const {
    searchParams,
    selectedOffer,
    selectedFare,
    passengers,
    setPassengers,
    contact,
    setContact,
    setStep,
    currentStep,
  } = useBookingStore();

  const createBooking = useCreateBooking();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  // Initialize passengers array if empty
  useEffect(() => {
    if (passengers.length === 0 && searchParams) {
      const newPassengers = Array.from({ length: searchParams.passengers.adults + searchParams.passengers.children }, (_, i) => ({
        title: 'Mr' as const,
        firstName: '',
        middleName: '',
        lastName: '',
        dateOfBirth: '',
        gender: 'M' as const,
        email: '',
        phone: '',
        nationality: 'Nigeria',
        isLeadPassenger: i === 0,
      }));
      setPassengers(newPassengers);
    }
  }, [searchParams, passengers.length, setPassengers]);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PassengerFormValues>({
    resolver: zodResolver(passengerWithContactSchema),
    defaultValues: {
      passengers,
      contact: contact || { email: '', phone: '', countryCode: '+234' },
    },
  });

  const watchedPassengers = watch('passengers');
  const watchedContact = watch('contact');

  const { fields, append, remove } = useFieldArray({ control, name: 'passengers' });

  const onSubmit = async (data: PassengerFormValues) => {
    if (!selectedOffer || !selectedFare || !searchParams) return;

    setIsSubmitting(true);

    try {
      const booking = await createBooking.mutateAsync({
        flightOfferId: selectedOffer.id,
        selectedFareCode: selectedFare.code,
        passengers: data.passengers,
        contact: data.contact,
        optionalServices: [],
      });

      // Store booking response and navigate
      // In real app, this would be handled by the store
      router.push('/book/confirmation');
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = (data: PassengerFormValues) => {
    setPassengers(data.passengers);
    setContact(data.contact);
    setStep('summary');
    router.push('/book/summary');
  };

  if (!selectedOffer || !selectedFare) {
    return (
      <div className="section">
        <div className="container-app">
          <Card className="p-12 text-center max-w-md mx-auto">
            <AlertCircle className="h-16 w-16 text-status-warning mx-auto mb-6" aria-hidden="true" />
            <h2 className="heading-2 mb-2">No Flight Selected</h2>
            <p className="text-surface-600 dark:text-surface-400 mb-6">
              Please select a flight first.
            </p>
            <Button onClick={() => router.push('/book/results')}>
              Back to Flights
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  const segment = selectedOffer.segments[0];
  const isReturn = selectedOffer.segments.length > 1 && selectedOffer.segments[1];
  const totalPrice = selectedFare.price.total * watchedPassengers.length;

  return (
    <div className="section">
      <div className="container-app">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-100 dark:bg-brand-900 text-brand-600">
              1
            </div>
            <div className="flex-1 h-1 bg-brand-600" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-100 dark:bg-brand-900 text-brand-600">
              2
            </div>
            <div className="flex-1 h-1 bg-brand-600" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-brand-600 text-white">
              3
            </div>
            <div className="flex-1 h-1 bg-surface-200 dark:bg-surface-700" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full font-medium bg-surface-100 dark:bg-surface-800 text-surface-400">
              4
            </div>
          </div>
          <div className="flex items-center justify-between text-sm text-surface-500 dark:text-surface-400">
            <span className="w-10 text-center">Search</span>
            <span className="flex-1 text-center">Select Flight</span>
            <span className="flex-1 text-center font-medium text-brand-600">Passengers</span>
            <span className="w-10 text-center">Summary</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Passenger Forms */}
          <div className="lg:col-span-2 space-y-6">
            <form onSubmit={handleSubmit(handleNext)} className="space-y-6" noValidate>
              {/* Flight Summary */}
              <Card className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                    <Plane className="h-6 w-6 text-brand-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-surface-900 dark:text-surface-50">
                      Enugu Air {segment.flightNumber}
                    </p>
                    <p className="text-sm text-surface-500 dark:text-surface-400">
                      {segment.origin.city} → {segment.destination.city} · {formatCurrency(selectedFare.price.total)} × {watchedPassengers.length}
                    </p>
                  </div>
                  <div className="ml-auto text-right">
                    <p className="font-bold text-brand-600 dark:text-brand-400">
                      {formatCurrency(totalPrice)}
                    </p>
                    <p className="text-xs text-surface-500">{CABIN_LABELS[selectedFare.cabinClass]}</p>
                  </div>
                </div>
              </Card>

              {/* Passengers */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="heading-3">Passenger Details</h2>
                  <Badge variant="primary">{watchedPassengers.length} Passenger{watchedPassengers.length !== 1 ? 's' : ''}</Badge>
                </div>

                {fields.map((field, index) => (
                  <Card key={field.id} className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="heading-4">
                        Passenger {index + 1}
                        {index === 0 && <Badge variant="primary" size="sm" className="ml-2">Lead</Badge>}
                      </h3>
                      {fields.length > 1 && (
                        <Button variant="ghost" size="sm" type="button" onClick={() => remove(index)} className="text-status-error">
                          <AlertCircle className="h-4 w-4 mr-1" aria-hidden="true" />
                          Remove
                        </Button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Select
                        label="Title"
                        options={TITLES}
                        {...register(`passengers.${index}.title`)}
                        error={errors.passengers?.[index]?.title?.message}
                      />
                      <Input
                        label="First Name"
                        {...register(`passengers.${index}.firstName`)}
                        error={errors.passengers?.[index]?.firstName?.message}
                        placeholder="John"
                      />
                      <Input
                        label="Middle Name (Optional)"
                        {...register(`passengers.${index}.middleName`)}
                        error={errors.passengers?.[index]?.middleName?.message}
                      />
                      <Input
                        label="Last Name"
                        {...register(`passengers.${index}.lastName`)}
                        error={errors.passengers?.[index]?.lastName?.message}
                        placeholder="Doe"
                      />
                      <Input
                        label="Date of Birth"
                        type="date"
                        {...register(`passengers.${index}.dateOfBirth`)}
                        error={errors.passengers?.[index]?.dateOfBirth?.message}
                        max={new Date().toISOString().split('T')[0]}
                      />
                      <Select
                        label="Gender"
                        options={[
                          { value: 'M', label: 'Male' },
                          { value: 'F', label: 'Female' },
                          { value: 'X', label: 'Other' },
                        ]}
                        {...register(`passengers.${index}.gender`)}
                        error={errors.passengers?.[index]?.gender?.message}
                      />
                      <Input
                        label="Email"
                        type="email"
                        {...register(`passengers.${index}.email`)}
                        error={errors.passengers?.[index]?.email?.message}
                        placeholder="john@example.com"
                      />
                      <Input
                        label="Phone"
                        type="tel"
                        {...register(`passengers.${index}.phone`)}
                        error={errors.passengers?.[index]?.phone?.message}
                        placeholder="+234 801 234 5678"
                      />
                      <Select
                        label="Nationality"
                        options={NATIONALITIES.map(n => ({ value: n, label: n }))}
                        {...register(`passengers.${index}.nationality`)}
                        error={errors.passengers?.[index]?.nationality?.message}
                      />
                    </div>

                    {/* Travel Documents */}
                    <div className="mt-4 pt-4 border-t border-border">
                      <h4 className="font-medium text-surface-900 dark:text-surface-50 mb-3 flex items-center gap-2">
                        <Shield className="h-5 w-5" aria-hidden="true" />
                        Travel Documents (Required for international flights)
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Select
                          label="Document Type"
                          options={DOCUMENT_TYPES}
                          {...register(`passengers.${index}.documentType`)}
                          error={errors.passengers?.[index]?.documentType?.message}
                        />
                        <Input
                          label="Document Number"
                          {...register(`passengers.${index}.documentNumber`)}
                          error={errors.passengers?.[index]?.documentNumber?.message}
                          placeholder="A12345678"
                        />
                        <Input
                          label="Expiry Date"
                          type="date"
                          {...register(`passengers.${index}.documentExpiry`)}
                          error={errors.passengers?.[index]?.documentExpiry?.message}
                          min={new Date().toISOString().split('T')[0]}
                        />
                        <Input
                          label="Issuing Country"
                          {...register(`passengers.${index}.documentCountry`)}
                          error={errors.passengers?.[index]?.documentCountry?.message}
                          placeholder="Nigeria"
                        />
                      </div>
                    </div>
                  </Card>
                ))}

                {fields.length < ((searchParams?.passengers?.adults ?? 1) + (searchParams?.passengers?.children ?? 0)) && (
                  <Button variant="outline" type="button" onClick={() => append({
                    title: 'Mr',
                    firstName: '',
                    middleName: '',
                    lastName: '',
                    dateOfBirth: '',
                    gender: 'M',
                    email: '',
                    phone: '',
                    nationality: 'Nigeria',
                    isLeadPassenger: false,
                  })} className="w-full">
                    <User className="h-4 w-4 mr-2" aria-hidden="true" />
                    Add Another Passenger
                  </Button>
                )}
              </div>

              {/* Contact Information */}
              <Card className="p-6">
                <h2 className="heading-3 mb-4 flex items-center gap-2">
                  <Mail className="h-6 w-6 text-brand-600" aria-hidden="true" />
                  Contact Information
                </h2>
                <p className="text-sm text-surface-500 dark:text-surface-400 mb-4">
                  We'll send booking confirmation and flight updates to this email and phone.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Email"
                    type="email"
                    {...register('contact.email')}
                    error={errors.contact?.email?.message}
                    placeholder="john@example.com"
                  />
                  <Select
                    label="Country Code"
                    options={[
                      { value: '+234', label: 'Nigeria (+234)' },
                      { value: '+1', label: 'US/Canada (+1)' },
                      { value: '+44', label: 'UK (+44)' },
                      { value: '+33', label: 'France (+33)' },
                    ]}
                    {...register('contact.countryCode')}
                  />
                  <Input
                    label="Phone Number"
                    type="tel"
                    {...register('contact.phone')}
                    error={errors.contact?.phone?.message}
                    placeholder="801 234 5678"
                  />
                </div>
              </Card>

              {/* Actions */}
              <div className="flex gap-3">
                <Button variant="secondary" type="button" onClick={() => router.back()} className="flex-1">
                  <ChevronRight className="h-4 w-4 mr-2 rotate-180" aria-hidden="true" />
                  Back
                </Button>
                <Button type="submit" loading={isSubmitting} className="flex-1">
                  Continue to Summary
                  <ChevronRight className="h-4 w-4 ml-2" aria-hidden="true" />
                </Button>
              </div>
            </form>
          </div>

          {/* Price Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h2 className="heading-4 mb-6">Price Summary</h2>
              <div className="space-y-4">
                <div className="flex justify-between text-surface-600 dark:text-surface-400">
                  <span>{CABIN_LABELS[selectedFare.cabinClass]} × {watchedPassengers.length}</span>
                  <span className="font-medium">{formatCurrency(selectedFare.price.total * watchedPassengers.length)}</span>
                </div>
                <div className="flex justify-between text-surface-600 dark:text-surface-400">
                  <span>Taxes & Fees</span>
                  <span className="font-medium">{formatCurrency((selectedFare.price.taxes + selectedFare.price.fees) * watchedPassengers.length)}</span>
                </div>
                <div className="border-t border-border pt-4 flex justify-between">
                  <span className="font-semibold text-surface-900 dark:text-surface-50">Total</span>
                  <span className="font-bold text-brand-600 dark:text-brand-400 text-lg">{formatCurrency(totalPrice)}</span>
                </div>
                <p className="text-xs text-surface-500 dark:text-surface-400 text-center">
                  All prices in NGN. No hidden fees.
                </p>
              </div>

              {/* Fare Rules */}
              <div className="mt-6 pt-6 border-t border-border space-y-3">
                <h3 className="font-medium text-surface-900 dark:text-surface-50">Fare Rules</h3>
                {selectedFare.restrictions.map((rule, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-surface-600 dark:text-surface-400">
                    <CheckCircle className="h-4 w-4 text-status-success flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{rule.description}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

const CABIN_LABELS: Record<string, string> = {
  economy: 'Economy',
  premium: 'Premium Economy',
  business: 'Business',
  first: 'First',
};