/**
 * Profile Form Components
 */

'use client';

import { useState } from 'react';
import { User, Mail, Phone, Calendar, Shield, CreditCard, Plus, Trash2, Edit2, Save, X } from 'lucide-react';
import { cn, formatDate } from '@/lib/utils';
import { Button, Input, Select, Card, Modal, Badge } from '@/components/ui';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { UserProfile, SavedPassenger, SavedPaymentMethod, FrequentFlyerAccount } from '@/types';

const profileSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().optional(),
  dateOfBirth: z.string().optional(),
  nationality: z.string().optional(),
  preferredLanguage: z.string().min(2),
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

type ProfileFormData = z.infer<typeof profileSchema>;

const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'ig', label: 'Igbo' },
  { value: 'ha', label: 'Hausa' },
  { value: 'yo', label: 'Yoruba' },
  { value: 'fr', label: 'French' },
];

const CURRENCIES = [
  { value: 'NGN', label: 'Nigerian Naira (₦)' },
  { value: 'USD', label: 'US Dollar ($)' },
  { value: 'EUR', label: 'Euro (€)' },
  { value: 'GBP', label: 'British Pound (£)' },
];

export function ProfileForm({
  profile,
  onUpdate,
  isLoading,
}: {
  profile: UserProfile;
  onUpdate: (data: Partial<UserProfile>) => void;
  isLoading?: boolean;
}) {
  const [isEditing, setIsEditing] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName,
      phone: profile.phone,
      dateOfBirth: profile.dateOfBirth,
      nationality: profile.nationality,
      preferredLanguage: profile.preferredLanguage,
      preferredCurrency: profile.preferredCurrency,
      marketingConsent: profile.marketingConsent,
      notificationPreferences: profile.notificationPreferences,
    },
  });

  const onSubmit = (data: ProfileFormData) => {
    onUpdate(data);
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="heading-4">Personal Information</h2>
          <Button variant="outline" onClick={() => setIsEditing(true)}>
            <Edit2 className="h-4 w-4 mr-2" aria-hidden="true" />
            Edit
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                <User className="h-6 w-6 text-brand-600" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm text-surface-500 dark:text-surface-400">Name</p>
                <p className="font-semibold text-surface-900 dark:text-surface-50 text-lg">
                  {profile.firstName} {profile.lastName}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                <Mail className="h-6 w-6 text-brand-600" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm text-surface-500 dark:text-surface-400">Email</p>
                <p className="font-medium text-surface-900 dark:text-surface-50">{profile.email}</p>
              </div>
            </div>

            {profile.phone && (
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                  <Phone className="h-6 w-6 text-brand-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm text-surface-500 dark:text-surface-400">Phone</p>
                  <p className="font-medium text-surface-900 dark:text-surface-50">{profile.phone}</p>
                </div>
              </div>
            )}

            {profile.dateOfBirth && (
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                  <Calendar className="h-6 w-6 text-brand-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm text-surface-500 dark:text-surface-400">Date of Birth</p>
                  <p className="font-medium text-surface-900 dark:text-surface-50">{formatDate(profile.dateOfBirth)}</p>
                </div>
              </div>
            )}

            {profile.nationality && (
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                  <Shield className="h-6 w-6 text-brand-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm text-surface-500 dark:text-surface-400">Nationality</p>
                  <p className="font-medium text-surface-900 dark:text-surface-50">{profile.nationality}</p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-surface-900 dark:text-surface-50 mb-3">Preferences</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
                  <div>
                    <p className="text-sm text-surface-600 dark:text-surface-400">Language</p>
                    <p className="font-medium">{LANGUAGES.find(l => l.value === profile.preferredLanguage)?.label || profile.preferredLanguage}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
                  <div>
                    <p className="text-sm text-surface-600 dark:text-surface-400">Currency</p>
                    <p className="font-medium">{CURRENCIES.find(c => c.value === profile.preferredCurrency)?.label || profile.preferredCurrency}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
                  <div>
                    <p className="text-sm text-surface-600 dark:text-surface-400">Marketing Emails</p>
                    <p className="font-medium">{profile.marketingConsent ? 'Subscribed' : 'Unsubscribed'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium text-surface-900 dark:text-surface-50 mb-3">Notifications</h3>
              <div className="space-y-2">
                {Object.entries(profile.notificationPreferences).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
                    <span className="text-sm text-surface-600 dark:text-surface-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <Badge variant={value ? 'success' : 'neutral'} size="sm">
                      {value ? 'On' : 'Off'}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        <div className="flex items-center justify-between">
          <h2 className="heading-4">Edit Profile</h2>
          <Button type="button" variant="ghost" onClick={() => setIsEditing(false)}>
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="First Name" {...register('firstName')} error={errors.firstName?.message} />
          <Input label="Last Name" {...register('lastName')} error={errors.lastName?.message} />
          <Input label="Phone" type="tel" {...register('phone')} error={errors.phone?.message} />
          <Input label="Date of Birth" type="date" {...register('dateOfBirth')} error={errors.dateOfBirth?.message} />
          <Input label="Nationality" {...register('nationality')} error={errors.nationality?.message} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Preferred Language"
            options={LANGUAGES}
            {...register('preferredLanguage')}
            error={errors.preferredLanguage?.message}
          />
          <Select
            label="Preferred Currency"
            options={CURRENCIES}
            {...register('preferredCurrency')}
            error={errors.preferredCurrency?.message}
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
            <div>
              <p className="font-medium text-surface-900 dark:text-surface-50">Marketing Communications</p>
              <p className="text-sm text-surface-500 dark:text-surface-400">Receive promotional emails and offers</p>
            </div>
            <Input
              type="checkbox"
              {...register('marketingConsent')}
              className="h-5 w-5"
            />
          </div>
        </div>

        <div>
          <h3 className="font-medium text-surface-900 dark:text-surface-50 mb-3">Notification Preferences</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Object.keys(profile.notificationPreferences).map((key) => (
              <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-surface-50 dark:bg-surface-800/50">
                <label className="text-sm text-surface-600 dark:text-surface-400 capitalize cursor-pointer flex items-center gap-2">
                  {key.replace(/([A-Z])/g, ' $1')}
                  <Input
                    type="checkbox"
                    {...register(`notificationPreferences.${key}` as any)}
                    className="h-4 w-4"
                  />
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t border-border">
          <Button type="button" variant="secondary" onClick={() => setIsEditing(false)} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" loading={isLoading} className="flex-1">
            Save Changes
          </Button>
        </div>
      </form>
    </Card>
  );
}

// Saved Passengers
export function SavedPassengersList({
  passengers,
  onAdd,
  onEdit,
  onDelete,
  onSetDefault,
}: {
  passengers: SavedPassenger[];
  onAdd: () => void;
  onEdit: (passenger: SavedPassenger) => void;
  onDelete: (id: string) => void;
  onSetDefault: (id: string) => void;
}) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="heading-4">Saved Passengers</h2>
        <Button onClick={onAdd} size="sm">
          <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
          Add Passenger
        </Button>
      </div>

      {passengers.length === 0 ? (
        <div className="text-center py-8">
          <User className="h-12 w-12 text-surface-300 dark:text-surface-600 mx-auto mb-4" aria-hidden="true" />
          <p className="text-surface-600 dark:text-surface-400">No saved passengers yet</p>
          <Button variant="outline" onClick={onAdd} className="mt-4">
            Add Your First Passenger
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {passengers.map((passenger) => (
            <div
              key={passenger.id}
              className="flex items-center justify-between p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-border"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                  <User className="h-5 w-5 text-brand-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium text-surface-900 dark:text-surface-50">
                    {passenger.title} {passenger.firstName} {passenger.lastName}
                  </p>
                  <p className="text-sm text-surface-500 dark:text-surface-400">
                    {passenger.nationality} · {formatDate(passenger.dateOfBirth)}
                    {passenger.frequentFlyerNumber && ` · FF: ${passenger.frequentFlyerNumber}`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {passenger.isDefault && (
                  <Badge variant="primary" size="sm">Default</Badge>
                )}
                {!passenger.isDefault && (
                  <Button variant="ghost" size="sm" onClick={() => onSetDefault(passenger.id)}>
                    Set Default
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={() => onEdit(passenger)}>
                  <Edit2 className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => onDelete(passenger.id)} className="text-status-error hover:text-status-error">
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

// Passenger Form Modal
export function PassengerFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: SavedPassenger | null;
  isLoading?: boolean;
}) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(
      z.object({
        title: z.enum(['Mr', 'Mrs', 'Ms', 'Miss', 'Dr', 'Mstr', 'Mlle']),
        firstName: z.string().min(1),
        lastName: z.string().min(1),
        dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        gender: z.enum(['M', 'F', 'X']),
        nationality: z.string().min(2),
        documentType: z.enum(['passport', 'national_id', 'drivers_license']).optional(),
        documentNumber: z.string().optional(),
        documentExpiry: z.string().optional(),
        documentCountry: z.string().optional(),
        frequentFlyerNumber: z.string().optional(),
      })
    ),
    defaultValues: initialData || {
      title: 'Mr',
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: 'M',
      nationality: 'Nigeria',
    },
  });

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Passenger' : 'Add Passenger'}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Title"
            options={[
              { value: 'Mr', label: 'Mr' },
              { value: 'Mrs', label: 'Mrs' },
              { value: 'Ms', label: 'Ms' },
              { value: 'Miss', label: 'Miss' },
              { value: 'Dr', label: 'Dr' },
              { value: 'Mstr', label: 'Mstr' },
              { value: 'Mlle', label: 'Mlle' },
            ]}
            {...register('title')}
            error={errors.title?.message}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="First Name" {...register('firstName')} error={errors.firstName?.message} />
          <Input label="Last Name" {...register('lastName')} error={errors.lastName?.message} />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <Input label="Date of Birth" type="date" {...register('dateOfBirth')} error={errors.dateOfBirth?.message} />
          <Select
            label="Gender"
            options={[
              { value: 'M', label: 'Male' },
              { value: 'F', label: 'Female' },
              { value: 'X', label: 'Other' },
            ]}
            {...register('gender')}
            error={errors.gender?.message}
          />
          <Input label="Nationality" {...register('nationality')} error={errors.nationality?.message} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Document Type"
            options={[
              { value: 'passport', label: 'Passport' },
              { value: 'national_id', label: 'National ID' },
              { value: 'drivers_license', label: "Driver's License" },
            ]}
            {...register('documentType')}
            error={errors.documentType?.message}
          />
          <Input label="Document Number" {...register('documentNumber')} error={errors.documentNumber?.message} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Document Expiry" type="date" {...register('documentExpiry')} error={errors.documentExpiry?.message} />
          <Input label="Document Country" {...register('documentCountry')} error={errors.documentCountry?.message} />
        </div>
        <Input label="Frequent Flyer Number" {...register('frequentFlyerNumber')} error={errors.frequentFlyerNumber?.message} />

        <div className="flex gap-3 pt-4 border-t border-border">
          <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" loading={isLoading} className="flex-1">
            {initialData ? 'Save Changes' : 'Add Passenger'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}