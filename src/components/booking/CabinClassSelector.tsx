/**
 * Cabin Class Selector Component
 */

'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui';
import type { CabinClass } from '@/types';

const CABIN_CLASSES: { value: CabinClass; label: string; description: string; icon: string }[] = [
  { value: 'economy', label: 'Economy', description: 'Comfortable seating, standard baggage', icon: '💺' },
  { value: 'premium', label: 'Premium Economy', description: 'Extra legroom, priority boarding', icon: '🛋️' },
  { value: 'business', label: 'Business', description: 'Lie-flat seats, lounge access, premium dining', icon: '💼' },
  { value: 'first', label: 'First Class', description: 'Private suites, finest dining, chauffeur service', icon: '👑' },
];

interface CabinClassSelectorProps {
  value: CabinClass;
  onChange: (classType: CabinClass) => void;
  disabled?: boolean;
}

export function CabinClassSelector({ value, onChange, disabled = false }: CabinClassSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const selectedClass = CABIN_CLASSES.find((c) => c.value === value);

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

  const handleSelect = (classType: CabinClass) => {
    onChange(classType);
    setIsOpen(false);
  };

  return (
    <div className="form-group relative">
      <label htmlFor="cabin-class-selector" className="label">
        Cabin Class
        <span className="text-status-error ml-1" aria-hidden="true">*</span>
      </label>

      <button
        ref={buttonRef}
        type="button"
        id="cabin-class-selector"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={cn(
          'input w-full text-left justify-start',
          disabled && 'cursor-not-allowed'
        )}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Select cabin class"
        disabled={disabled}
      >
        <span className="text-2xl mr-3 flex-shrink-0">{selectedClass?.icon}</span>
        <div className="flex-1 text-left">
          <p className="font-medium text-surface-900 dark:text-surface-50">{selectedClass?.label}</p>
          <p className="text-xs text-surface-500 dark:text-surface-400">{selectedClass?.description}</p>
        </div>
        <ChevronDown className="h-5 w-5 ml-auto text-surface-400" aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          ref={popoverRef}
          className="absolute z-[100] top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-elevated overflow-hidden animate-scale-in"
          role="listbox"
          aria-label="Select cabin class"
        >
          <ul className="divide-y divide-border" role="list">
            {CABIN_CLASSES.map((cabin) => (
              <li key={cabin.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={cabin.value === value}
                  onClick={() => handleSelect(cabin.value)}
                  className={cn(
                    'w-full px-4 py-4 text-left transition-colors',
                    cabin.value === value
                      ? 'bg-brand-50 dark:bg-brand-900/30'
                      : 'hover:bg-surface-50 dark:hover:bg-surface-800'
                  )}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{cabin.icon}</span>
                    <div className="flex-1">
                      <p className="font-medium text-surface-900 dark:text-surface-50">{cabin.label}</p>
                      <p className="text-sm text-surface-500 dark:text-surface-400">{cabin.description}</p>
                    </div>
                    {cabin.value === value && (
                      <Check className="h-5 w-5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                    )}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}