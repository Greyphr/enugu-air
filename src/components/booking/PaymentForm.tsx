/**
 * Payment Form Component
 * Mock payment form - DEMO ONLY
 */

'use client';

import { useState } from 'react';
import { CreditCard, Lock, CheckCircle, AlertCircle, ChevronDown } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { Button, Input, Select, Card } from '@/components/ui';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { FareOption, Passenger } from '@/types';

const paymentSchema = z.object({
  method: z.enum(['card', 'bank_transfer', 'ussd', 'wallet']),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvv: z.string().optional(),
  cardName: z.string().optional(),
  bankCode: z.string().optional(),
  accountNumber: z.string().optional(),
  ussdCode: z.string().optional(),
  walletProvider: z.string().optional(),
}).refine(
  (data) => {
    if (data.method === 'card') {
      return data.cardNumber && data.cardExpiry && data.cardCvv && data.cardName;
    }
    return true;
  },
  { message: 'Please fill in all card details', path: ['cardNumber'] }
);

type PaymentFormData = z.infer<typeof paymentSchema>;

const PAYMENT_METHODS = [
  { value: 'card', label: 'Credit/Debit Card', description: 'Visa, Mastercard, Verve', icon: CreditCard },
  { value: 'bank_transfer', label: 'Bank Transfer', description: 'Direct bank transfer', icon: '🏦' },
  { value: 'ussd', label: 'USSD', description: 'Pay via USSD code', icon: '📱' },
  { value: 'wallet', label: 'Mobile Wallet', description: 'OPay, PalmPay, etc.', icon: '👛' },
];

const BANKS = [
  { value: '044', label: 'Access Bank' },
  { value: '014', label: 'First Bank' },
  { value: '058', label: 'GTBank' },
  { value: '033', label: 'UBA' },
  { value: '057', label: 'Zenith Bank' },
  { value: '070', label: 'Fidelity Bank' },
  { value: '221', label: 'Stanbic IBTC' },
  { value: '232', label: 'Sterling Bank' },
];

const WALLETS = [
  { value: 'opay', label: 'OPay' },
  { value: 'palmpay', label: 'PalmPay' },
  { value: 'kuda', label: 'Kuda' },
  { value: 'moniepoint', label: 'Moniepoint' },
];

interface PaymentFormProps {
  flight: any;
  fare: FareOption;
  passengers: Passenger[];
  contact: { email: string; phone: string } | null;
  optionalServices: string[];
  currency?: string;
  totalAmount: number;
  onSubmit: (data: PaymentFormData) => Promise<void>;
  onBack: () => void;
  isLoading?: boolean;
}

export function PaymentForm({
  flight,
  fare,
  passengers,
  contact,
  optionalServices,
  currency = 'NGN',
  totalAmount,
  onSubmit,
  onBack,
  isLoading = false,
}: PaymentFormProps) {
  const [selectedMethod, setSelectedMethod] = useState<'card' | 'bank_transfer' | 'ussd' | 'wallet'>('card');
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
    defaultValues: { method: 'card' },
  });

  const watchedMethod = watch('method');

  const handlePaymentSubmit = async (data: PaymentFormData) => {
    await onSubmit(data);
    setShowSuccess(true);
  };

  if (showSuccess) {
    return (
      <div className="text-center py-12">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" aria-hidden="true" />
        </div>
        <h2 className="heading-2 mb-2">Payment Successful!</h2>
        <p className="text-surface-600 dark:text-surface-400 mb-6">
          Your booking is being confirmed. Redirecting to confirmation...
        </p>
        <div className="flex h-8 w-8 items-center justify-center rounded-full border-4 border-brand-200 border-t-brand-600 animate-spin mx-auto" aria-hidden="true" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(handlePaymentSubmit)} className="space-y-6" noValidate>
      {/* Payment Method Selection */}
      <Card className="p-6">
        <h2 className="heading-4 mb-6 flex items-center gap-2">
          <CreditCard className="h-6 w-6 text-brand-600" aria-hidden="true" />
          Payment Method
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Select payment method">
          {PAYMENT_METHODS.map((method) => (
            <button
              key={method.value}
              type="button"
              role="radio"
              aria-checked={selectedMethod === method.value}
              onClick={() => {
                const value = method.value as 'card' | 'bank_transfer' | 'ussd' | 'wallet';
                setSelectedMethod(value);
                setValue('method', value);
              }}
              className={cn(
                'relative p-4 rounded-xl border-2 transition-all duration-200 text-left',
                selectedMethod === method.value
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30'
                  : 'border-border hover:border-brand-300 dark:hover:border-brand-700'
              )}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                  {typeof method.icon === 'string' ? (
                    <span className="text-2xl">{method.icon}</span>
                  ) : (
                    <method.icon className="h-5 w-5 text-brand-600" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-surface-900 dark:text-surface-50">{method.label}</p>
                  <p className="text-sm text-surface-500 dark:text-surface-400">{method.description}</p>
                </div>
              </div>
              {selectedMethod === method.value && (
                <div className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600">
                  <CheckCircle className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                </div>
              )}
            </button>
          ))}
        </div>
      </Card>

      {/* Card Details */}
      {watchedMethod === 'card' && (
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <Lock className="h-5 w-5 text-brand-600" aria-hidden="true" />
            <span className="font-medium text-surface-900 dark:text-surface-50">Secure Card Payment</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              PCI DSS Compliant
            </span>
          </div>

          <div className="space-y-4">
            <Input
              label="Card Number"
              placeholder="1234 5678 9012 3456"
              {...register('cardNumber')}
              error={errors.cardNumber?.message}
              inputMode="numeric"
              maxLength={19}
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Expiry (MM/YY)"
                placeholder="12/28"
                {...register('cardExpiry')}
                error={errors.cardExpiry?.message}
                inputMode="numeric"
                maxLength={5}
              />
              <Input
                label="CVV"
                placeholder="123"
                type="password"
                {...register('cardCvv')}
                error={errors.cardCvv?.message}
                inputMode="numeric"
                maxLength={4}
              />
            </div>
            <Input
              label="Cardholder Name"
              placeholder="CHIDI OKONKWO"
              {...register('cardName')}
              error={errors.cardName?.message}
            />
          </div>
        </Card>
      )}

      {/* Bank Transfer */}
      {watchedMethod === 'bank_transfer' && (
        <Card className="p-6">
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-border">
              <p className="font-medium text-surface-900 dark:text-surface-50 mb-2">Enugu Air Bank Account</p>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Bank:</span> GTBank</p>
                <p><span className="font-medium">Account:</span> 0123456789</p>
                <p><span className="font-medium">Amount:</span> {formatCurrency(totalAmount, currency)}</p>
                <p><span className="font-medium">Reference:</span> EE{Date.now().toString(36).toUpperCase()}</p>
              </div>
            </div>
            <Input
              label="Your Bank"
              {...register('bankCode')}
              error={errors.bankCode?.message}
            >
              <Select options={BANKS} placeholder="Select your bank" />
            </Input>
            <Input
              label="Account Number"
              placeholder="0123456789"
              {...register('accountNumber')}
              error={errors.accountNumber?.message}
              inputMode="numeric"
              maxLength={10}
            />
          </div>
        </Card>
      )}

      {/* USSD */}
      {watchedMethod === 'ussd' && (
        <Card className="p-6">
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-border">
              <p className="font-medium text-surface-900 dark:text-surface-50 mb-2">Dial USSD Code</p>
              <p className="text-2xl font-mono font-bold text-brand-600 dark:text-brand-400 text-center">
                *737*50*{totalAmount}#
              </p>
              <p className="text-sm text-surface-500 dark:text-surface-400 text-center mt-2">
                Follow prompts to complete payment
              </p>
            </div>
            <Input
              label="USSD Code Entered"
              placeholder="*737*50*50000#"
              {...register('ussdCode')}
              error={errors.ussdCode?.message}
            />
          </div>
        </Card>
      )}

      {/* Mobile Wallet */}
      {watchedMethod === 'wallet' && (
        <Card className="p-6">
          <div className="space-y-4">
            <Select
              label="Wallet Provider"
              options={WALLETS}
              placeholder="Select wallet"
              {...register('walletProvider')}
              error={errors.walletProvider?.message}
            />
            <Input
              label="Phone Number"
              placeholder="08012345678"
              {...register('accountNumber')}
              error={errors.accountNumber?.message}
              inputMode="tel"
            />
          </div>
        </Card>
      )}

      {/* Order Summary */}
      <Card className="p-6">
        <h2 className="heading-4 mb-4">Order Summary</h2>
        <div className="space-y-3">
          <div className="flex justify-between text-surface-600 dark:text-surface-400">
            <span>Flight Total × {passengers.length}</span>
            <span className="font-medium">{formatCurrency(totalAmount - 5000, currency)}</span>
          </div>
          <div className="flex justify-between text-surface-600 dark:text-surface-400">
            <span>Service Fee</span>
            <span className="font-medium">{formatCurrency(5000, currency)}</span>
          </div>
          <div className="border-t border-border pt-3 flex justify-between">
            <span className="font-semibold text-surface-900 dark:text-surface-50">Total</span>
            <span className="font-bold text-brand-600 dark:text-brand-400 text-lg tabular-nums">
              {formatCurrency(totalAmount, currency)}
            </span>
          </div>
        </div>
      </Card>

      {/* Terms & Submit */}
      <div className="space-y-4">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
          <Input
            type="checkbox"
            id="terms"
            className="mt-1 h-4 w-4"
            required
          />
          <label htmlFor="terms" className="text-sm text-surface-600 dark:text-surface-400">
            I agree to the <a href="/terms" className="link">Terms & Conditions</a> and
            <a href="/privacy" className="link">Privacy Policy</a>. I understand this booking is subject to
            airline fare rules and cancellation policies.
          </label>
        </div>

        <div className="flex gap-3">
          <Button variant="secondary" type="button" onClick={onBack} className="flex-1">
            Back
          </Button>
          <Button type="submit" loading={isLoading} className="flex-1">
            Pay {formatCurrency(totalAmount, currency)}
          </Button>
        </div>

        <p className="text-xs text-center text-surface-500 dark:text-surface-400">
          Your payment is secured by 256-bit SSL encryption. We don't store your card details.
        </p>
      </div>
    </form>
  );
}