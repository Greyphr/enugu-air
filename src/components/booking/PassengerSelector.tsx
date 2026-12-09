/**
 * Passenger Selector Component
 */

'use client';

import { useState, useRef, useEffect } from 'react';
import { Plus, Minus, User, UserPlus, Baby, Smile } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui';

interface PassengerCount {
  adults: number;
  children: number;
  infants: number;
}

interface PassengerSelectorProps {
  value: PassengerCount;
  onChange: (count: PassengerCount) => void;
  disabled?: boolean;
  maxPassengers?: number;
}

const PASSENGER_TYPES = [
  { key: 'adults' as const, label: 'Adults', description: 'Ages 12+', icon: User, min: 1, max: 9 },
  { key: 'children' as const, label: 'Children', description: 'Ages 2–11', icon: Smile, min: 0, max: 8 },
  { key: 'infants' as const, label: 'Infants', description: 'Under 2', icon: Baby, min: 0, max: 8 },
];

export function PassengerSelector({ value, onChange, disabled = false, maxPassengers = 9 }: PassengerSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const totalPassengers = value.adults + value.children + value.infants;

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (buttonRef.current && !buttonRef.current.contains(e.target as Node)) {
        if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
          setIsOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const canIncrement = (type: keyof PassengerCount) => {
    if (disabled) return false;
    if (totalPassengers >= maxPassengers) return false;
    const config = PASSENGER_TYPES.find((t) => t.key === type)!;
    return value[type] < config.max;
  };

  const canDecrement = (type: keyof PassengerCount) => {
    if (disabled) return false;
    const config = PASSENGER_TYPES.find((t) => t.key === type)!;
    return value[type] > config.min;
  };

  const handleIncrement = (type: keyof PassengerCount) => {
    if (!canIncrement(type)) return;
    onChange({ ...value, [type]: value[type] + 1 });
  };

  const handleDecrement = (type: keyof PassengerCount) => {
    if (!canDecrement(type)) return;
    onChange({ ...value, [type]: value[type] - 1 });
  };

  const displayText = `${totalPassengers} passenger${totalPassengers !== 1 ? 's' : ''}`;

  return (
    <div className="form-group relative">
      <label htmlFor="passenger-selector" className="label">
        Passengers
        <span className="text-status-error ml-1" aria-hidden="true">*</span>
      </label>

      <button
        ref={buttonRef}
        type="button"
        id="passenger-selector"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={cn(
          'input w-full text-left justify-start',
          disabled && 'cursor-not-allowed'
        )}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label="Select passengers"
        disabled={disabled}
      >
        <UserPlus className="h-5 w-5 mr-3 text-surface-400 flex-shrink-0" aria-hidden="true" />
        <span className="truncate">{displayText}</span>
        <ChevronDown className="h-5 w-5 ml-auto text-surface-400" aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          ref={popoverRef}
          className="absolute z-[100] top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-elevated p-4 animate-scale-in"
          role="dialog"
          aria-label="Select passengers"
        >
          <div className="space-y-4">
            {PASSENGER_TYPES.map(({ key, label, description, icon: IconComponent, min, max }) => {
              const count = value[key];
              const Icon = IconComponent;
              return (
                <div key={key} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                      <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-surface-900 dark:text-surface-50">{label}</p>
                      <p className="text-sm text-surface-500 dark:text-surface-400">{description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDecrement(key)}
                      disabled={!canDecrement(key)}
                      aria-label={`Decrease ${label}`}
                      className="h-10 w-10 p-0"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <span className="w-12 text-center font-medium text-surface-900 dark:text-surface-50">
                      {count}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleIncrement(key)}
                      disabled={!canIncrement(key)}
                      aria-label={`Increase ${label}`}
                      className="h-10 w-10 p-0"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              );
            })}

            <div className="pt-2 border-t border-border flex items-center justify-between">
              <span className="text-sm text-surface-600 dark:text-surface-400">Total passengers</span>
              <span className="font-semibold text-surface-900 dark:text-surface-50">
                {totalPassengers} / {maxPassengers}
              </span>
            </div>

            {totalPassengers >= maxPassengers && (
              <p className="text-sm text-status-warning flex items-center gap-1">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                Maximum passenger limit reached
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Need to import ChevronDown and AlertTriangle
import { ChevronDown, AlertTriangle } from 'lucide-react';