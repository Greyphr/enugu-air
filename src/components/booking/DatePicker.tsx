/**
 * Date Picker Component
 * Using react-day-picker for accessible date selection
 */

'use client';

import { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn, formatDate, formatTime } from '@/lib/utils';
import { Button } from '@/components/ui';
import { DayPicker, Months } from 'react-day-picker';
import { format, startOfMonth, addMonths, isBefore, isAfter, isSameDay, parseISO } from 'date-fns';

interface DatePickerProps {
  label: string;
  value?: string; // ISO date string
  onChange: (date: string | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  minDate?: Date;
  maxDate?: Date;
  mode?: 'single' | 'range';
  returnValue?: string; // For range mode
  onReturnChange?: (date: string | undefined) => void;
  showTime?: boolean;
}

export function DatePicker({
  label,
  value,
  onChange,
  placeholder = 'Select date',
  disabled = false,
  required = false,
  error,
  minDate = new Date(),
  maxDate,
  mode = 'single',
  returnValue,
  onReturnChange,
  showTime = false,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [displayMonth, setDisplayMonth] = useState(startOfMonth(minDate));
  const inputRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const selectedDate = value ? parseISO(value) : undefined;
  const selectedReturnDate = returnValue ? parseISO(returnValue) : undefined;

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(e.target as Node)) {
        if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
          setIsOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Format display value
  const displayValue = value ? formatDate(value) : placeholder;

  const handleDayClick = (day: Date, modifiers: any) => {
    if (modifiers.disabled) return;

    if (mode === 'range') {
      if (!selectedDate || (selectedDate && selectedReturnDate)) {
        // Start new range
        onChange(format(day, 'yyyy-MM-dd'));
        onReturnChange?.(undefined);
      } else if (isBefore(day, selectedDate!)) {
        // Select earlier date as departure
        onChange(format(day, 'yyyy-MM-dd'));
      } else {
        // Select return date
        onReturnChange?.(format(day, 'yyyy-MM-dd'));
      }
    } else {
      onChange(format(day, 'yyyy-MM-dd'));
      setIsOpen(false);
    }
  };

  const isDayInRange = (day: Date) => {
    if (!selectedDate || !selectedReturnDate) return false;
    return isAfter(day, selectedDate) && isBefore(day, selectedReturnDate);
  };

  const isDaySelected = (day: Date) => {
    if (selectedDate && isSameDay(day, selectedDate)) return true;
    if (selectedReturnDate && isSameDay(day, selectedReturnDate)) return true;
    return false;
  };

  const isDayDisabled = (day: Date) => {
    if (isBefore(day, startOfMonth(minDate))) return true;
    if (maxDate && isAfter(day, maxDate)) return true;
    return false;
  };

  const goToPrevMonth = () => {
    setDisplayMonth((prev) => addMonths(prev, -1));
  };

  const goToNextMonth = () => {
    const next = addMonths(displayMonth, 1);
    if (!maxDate || !isAfter(next, maxDate)) {
      setDisplayMonth(next);
    }
  };

  const monthLabel = format(displayMonth, 'MMMM yyyy');

  return (
    <div className="form-group relative">
      <label htmlFor={label.toLowerCase().replace(/\s+/g, '-')} className="label">
        {label}
        {required && <span className="text-status-error ml-1" aria-hidden="true">*</span>}
      </label>

      <div className="relative">
        <button
          ref={inputRef}
          type="button"
          id={label.toLowerCase().replace(/\s+/g, '-')}
          onClick={() => !disabled && setIsOpen(true)}
          className={cn(
            'input w-full text-left justify-start',
            disabled && 'cursor-not-allowed',
            error && 'border-status-error',
            !value && 'text-surface-400'
          )}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-label={label}
          disabled={disabled}
        >
          <Calendar className="h-5 w-5 mr-3 text-surface-400 flex-shrink-0" aria-hidden="true" />
          <span className="truncate">{displayValue}</span>
          <ChevronRight className="h-5 w-5 ml-auto text-surface-400" aria-hidden="true" />
        </button>

        {value && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange(undefined);
              if (mode === 'range') onReturnChange?.(undefined);
            }}
            className="absolute right-10 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600"
            aria-label="Clear date"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        {isOpen && (
          <div
            ref={popoverRef}
            className="absolute z-[100] top-full left-0 mt-2 w-72 bg-card border border-border rounded-xl shadow-elevated p-3 animate-scale-in"
            role="dialog"
            aria-label={`Select ${label.toLowerCase()}`}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <Button variant="ghost" size="sm" onClick={goToPrevMonth} aria-label="Previous month">
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </Button>
              <span className="font-medium text-surface-900 dark:text-surface-50">{monthLabel}</span>
              <Button variant="ghost" size="sm" onClick={goToNextMonth} aria-label="Next month" disabled={maxDate && isAfter(addMonths(displayMonth, 1), maxDate)}>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            {/* Calendar */}
            <DayPicker
              month={displayMonth}
              numberOfMonths={1}
              fromDate={minDate}
              toDate={maxDate}
              selected={mode === 'range' ? { from: selectedDate, to: selectedReturnDate } : (selectedDate as any)}
              onSelect={handleDayClick as any}
              classNames={{
                month: 'space-y-2',
                caption: 'flex items-center justify-between',
                caption_label: 'font-medium text-surface-900 dark:text-surface-50',
                nav_button: 'p-1 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800',
                nav_button_previous: '',
                nav_button_next: '',
                table: 'w-full border-collapse',
                head_row: '',
                head_cell: 'w-10 h-8 text-center text-xs font-medium text-surface-500 dark:text-surface-400',
                row: '',
                cell: 'relative p-0',
                day: (modifiers: any): string => {
                  const base = 'w-10 h-10 flex items-center justify-center rounded-lg text-sm transition-colors';
                  if (modifiers.disabled) return `${base} text-surface-300 dark:text-surface-600 cursor-not-allowed`;
                  if (modifiers.selected) return `${base} bg-brand-600 text-white font-medium`;
                  if (modifiers.today && !modifiers.selected) return `${base} ring-2 ring-brand-600`;
                  if (modifiers.range_start) return `${base} bg-brand-600 text-white font-medium rounded-l-lg rounded-r-none`;
                  if (modifiers.range_end) return `${base} bg-brand-600 text-white font-medium rounded-r-lg rounded-l-none`;
                  if (modifiers.range_middle) return `${base} bg-brand-100 dark:bg-brand-900/30`;
                  return `${base} hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-900 dark:text-surface-50`;
                },
                day_button: '',
              } as any}
              modifiers={{
                range_start: (day): boolean => mode === 'range' && !!selectedDate && isSameDay(day, selectedDate),
                range_end: (day): boolean => mode === 'range' && !!selectedReturnDate && isSameDay(day, selectedReturnDate),
                range_middle: (day): boolean => mode === 'range' && isDayInRange(day),
                today: (day): boolean => isSameDay(day, new Date()),
              }}
              disabled={{
                before: minDate,
                after: maxDate,
              }}
              showOutsideDays
              fixedWeeks
            />

            {/* Time notice */}
            {showTime && (
              <p className="text-xs text-surface-500 dark:text-surface-400 mt-3 text-center">
                Flight times displayed in local time (WAT, UTC+1)
              </p>
            )}
          </div>
        )}
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}