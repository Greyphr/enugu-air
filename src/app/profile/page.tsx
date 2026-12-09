/**
 * Profile Page
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, Phone, Calendar, Shield, CreditCard, Settings, LogOut, Bell, Key, Trash2, Edit2, Plus, ChevronRight, CheckCircle } from 'lucide-react';
import { formatDate, cn } from '@/lib/utils';
import { Button, Card, Badge, Input, Select, Modal, ConfirmDialog, Skeleton } from '@/components/ui';
import { ProfileForm, SavedPassengersList, PassengerFormModal } from '@/components/profile/ProfileForm';
import { useProfile, useUpdateProfile, useAddSavedPassenger, useRemoveSavedPassenger } from '@/lib/hooks/useQueries';
import { useToast } from '@/components/ui/Toast';
import type { SavedPassenger, SavedPaymentMethod } from '@/types';

const menuItems = [
  { id: 'personal', label: 'Personal Information', icon: User },
  { id: 'passengers', label: 'Saved Passengers', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'payment', label: 'Payment Methods', icon: CreditCard },
];

export default function ProfilePage() {
  const router = useRouter();
  const { toast, success, error } = useToast();
  const [activeTab, setActiveTab] = useState<string>('personal');
  const [showPassengerModal, setShowPassengerModal] = useState(false);
  const [editingPassenger, setEditingPassenger] = useState<SavedPassenger | null>(null);
  const [deletingPassengerId, setDeletingPassengerId] = useState<string | null>(null);

  // In real app, get userId from auth context
  const userId = 'USR-789456';

  const { data: profile, isLoading } = useProfile(userId);
  const updateProfile = useUpdateProfile();
  const addPassenger = useAddSavedPassenger();
  const removePassenger = useRemoveSavedPassenger();

  const handlePassengerSubmit = async (data: any) => {
    try {
      if (editingPassenger) {
        // Update existing
        // In real app, call update API
        success('Updated', 'Passenger details saved');
      } else {
        // Add new
        await addPassenger.mutateAsync({ userId, passenger: data });
        success('Added', 'Passenger saved successfully');
      }
      setShowPassengerModal(false);
      setEditingPassenger(null);
    } catch (err) {
      error('Error', 'Failed to save passenger');
    }
  };

  const handleDeletePassenger = async (id: string) => {
    try {
      await removePassenger.mutateAsync({ userId, passengerId: id });
      success('Deleted', 'Passenger removed');
      setDeletingPassengerId(null);
    } catch (err) {
      error('Error', 'Failed to remove passenger');
    }
  };

  if (isLoading) {
    return (
      <div className="section">
        <div className="container-app">
          <div className="mb-8">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64 mt-2" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <Skeleton className="h-64" />
            <div className="lg:col-span-3 space-y-6">
              <Skeleton className="h-80" />
              <Skeleton className="h-80" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="section">
        <div className="container-app text-center py-16">
          <User className="h-16 w-16 text-surface-300 dark:text-surface-600 mx-auto mb-6" aria-hidden="true" />
          <h1 className="heading-2 mb-2">Please Sign In</h1>
          <p className="text-surface-600 dark:text-surface-400 mb-6">
            Access your profile, saved passengers, and trip history.
          </p>
          <Button onClick={() => router.push('/login')}>
            Sign In
          </Button>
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
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 dark:bg-brand-900/30">
                <User className="h-8 w-8 text-brand-600" aria-hidden="true" />
              </div>
              <div>
                <h1 className="heading-1 mb-1">{profile.firstName} {profile.lastName}</h1>
                <p className="text-surface-600 dark:text-surface-400">{profile.email}</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => router.push('/settings')}>
              <Settings className="h-4 w-4 mr-2" aria-hidden="true" />
              Settings
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-4 sticky top-24">
              <nav className="space-y-1" aria-label="Profile sections">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={cn(
                        'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors',
                        activeTab === item.id
                          ? 'bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300'
                          : 'text-surface-600 hover:text-surface-900 hover:bg-surface-100 dark:text-surface-400 dark:hover:text-surface-50 dark:hover:bg-surface-800'
                      )}
                    >
                      <Icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-6 pt-6 border-t border-border">
                <Button variant="outline" className="w-full justify-start text-status-error" onClick={() => {
                  // Handle logout
                  success('Signed out', 'You have been signed out');
                }}>
                  <LogOut className="h-4 w-4 mr-2" aria-hidden="true" />
                  Sign Out
                </Button>
              </div>
            </Card>
          </div>

          {/* Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Personal Information */}
            {activeTab === 'personal' && profile && (
              <ProfileForm
                profile={profile}
                onUpdate={async (data) => {
                  try {
                    await updateProfile.mutateAsync({ userId, updates: data });
                    success('Updated', 'Profile saved successfully');
                  } catch (err) {
                    error('Error', 'Failed to update profile');
                  }
                }}
                isLoading={updateProfile.isPending}
              />
            )}

            {/* Saved Passengers */}
            {activeTab === 'passengers' && profile && (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="heading-2">Saved Passengers</h2>
                  <Button onClick={() => { setEditingPassenger(null); setShowPassengerModal(true); }}>
                    <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
                    Add Passenger
                  </Button>
                </div>
                <SavedPassengersList
                  passengers={profile.savedPassengers}
                  onAdd={() => { setEditingPassenger(null); setShowPassengerModal(true); }}
                  onEdit={(p) => { setEditingPassenger(p); setShowPassengerModal(true); }}
                  onDelete={(id) => setDeletingPassengerId(id)}
                  onSetDefault={(id) => {
                    // In real app, call API
                    success('Updated', 'Default passenger set');
                  }}
                />
              </>
            )}

            {/* Notifications */}
            {activeTab === 'notifications' && profile && (
              <Card className="p-6">
                <h2 className="heading-3 mb-6">Notification Preferences</h2>
                <div className="space-y-4">
                  {Object.entries(profile.notificationPreferences).map(([key, value]: [string, unknown]) => (
                    <div key={key} className="flex items-center justify-between p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                          <Bell className="h-5 w-5 text-brand-600" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-medium text-surface-900 dark:text-surface-50 capitalize">
                            {key.replace(/([A-Z])/g, ' $1')}
                          </p>
                          <p className="text-sm text-surface-500">
                            {key === 'flightReminders' && 'Get reminders before your flights'}
                            {key === 'priceAlerts' && 'Be notified when prices drop'}
                            {key === 'promotions' && 'Receive special offers and deals'}
                            {key === 'checkInReminders' && 'Reminder when check-in opens'}
                          </p>
                        </div>
                      </div>
                      <Input
                        type="checkbox"
                        checked={value as boolean}
                        onChange={(e) => {
                          const updates = { notificationPreferences: { ...profile.notificationPreferences, [key]: e.target.checked } };
                          updateProfile.mutate({ userId, updates });
                        }}
                        className="h-5 w-5"
                      />
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Security */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <Card className="p-6">
                  <h2 className="heading-3 mb-6">Password</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                          <Key className="h-5 w-5 text-brand-600" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-medium text-surface-900 dark:text-surface-50">Change Password</p>
                          <p className="text-sm text-surface-500">Last changed 3 months ago</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Change</Button>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                          <Shield className="h-5 w-5 text-brand-600" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-medium text-surface-900 dark:text-surface-50">Two-Factor Authentication</p>
                          <p className="text-sm text-surface-500">Add an extra layer of security</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Enable</Button>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h2 className="heading-3 mb-6">Active Sessions</h2>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                          <CheckCircle className="h-5 w-5 text-green-600" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-medium text-surface-900 dark:text-surface-50">Current Session</p>
                          <p className="text-sm text-surface-500">Chrome on Windows · Active now</p>
                        </div>
                      </div>
                      <Badge variant="success" size="sm">Current</Badge>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-100 dark:bg-surface-800">
                          <Phone className="h-5 w-5 text-surface-500" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-medium text-surface-900 dark:text-surface-50">Mobile App</p>
                          <p className="text-sm text-surface-500">iOS · Last active 2 hours ago</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-status-error">Revoke</Button>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Payment Methods */}
            {activeTab === 'payment' && profile && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="heading-2">Payment Methods</h2>
                  <Button variant="outline">
                    <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
                    Add Method
                  </Button>
                </div>
                <Card className="p-6">
                  {profile.paymentMethods.length === 0 ? (
                    <div className="text-center py-12">
                      <CreditCard className="h-12 w-12 text-surface-300 dark:text-surface-600 mx-auto mb-4" aria-hidden="true" />
                      <p className="text-surface-600 dark:text-surface-400 mb-4">No payment methods saved</p>
                      <Button variant="outline">Add Your First Card</Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {profile.paymentMethods.map((method: SavedPaymentMethod) => (
                        <div key={method.id} className="flex items-center justify-between p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-border">
                          <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                              <CreditCard className="h-6 w-6 text-brand-600" aria-hidden="true" />
                            </div>
                            <div>
                              <p className="font-medium text-surface-900 dark:text-surface-50">{method.nickname}</p>
                              <p className="text-sm text-surface-500 dark:text-surface-400">{method.maskedDetails}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {method.isDefault && <Badge variant="primary" size="sm">Default</Badge>}
                            <Button variant="ghost" size="sm" className="text-status-error">
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Passenger Modal */}
      <PassengerFormModal
        isOpen={showPassengerModal}
        onClose={() => { setShowPassengerModal(false); setEditingPassenger(null); }}
        onSubmit={handlePassengerSubmit}
        initialData={editingPassenger}
        isLoading={addPassenger.isPending}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={!!deletingPassengerId}
        onClose={() => setDeletingPassengerId(null)}
        onConfirm={() => handleDeletePassenger(deletingPassengerId!)}
        title="Remove Passenger"
        message="Are you sure you want to remove this saved passenger? This action cannot be undone."
        confirmText="Remove"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
}