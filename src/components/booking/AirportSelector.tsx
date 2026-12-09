/**
 * Airport Selector Component
 * Autocomplete search for airports
 */

'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Search, X, Plane, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { airports, searchAirports, getAirportByCode, type Airport } from '@/lib/mock-data/airports';
import { Button } from '@/components/ui';

interface AirportSelectorProps {
  label: string;
  value: string;
  onChange: (code: string) => void;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  excludeCode?: string; // Code to exclude from results (e.g., origin when selecting destination)
  showPopular?: boolean;
  className?: string;
}

export function AirportSelector({
  label,
  value,
  onChange,
  placeholder = 'Search airport or city',
  disabled = false,
  required = false,
  error,
  excludeCode,
  showPopular = true,
  className,
}: AirportSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filteredAirports = query
    ? searchAirports(query).filter((a) => a.code !== excludeCode)
    : showPopular
    ? airports.filter((a) => a.code !== excludeCode)
    : airports.filter((a) => a.code !== excludeCode);

  const selectedAirport = getAirportByCode(value);

  // Handle keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setHighlightedIndex((prev) => Math.min(prev + 1, filteredAirports.length - 1));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setHighlightedIndex((prev) => Math.max(prev - 1, -1));
          break;
        case 'Enter':
          e.preventDefault();
          if (highlightedIndex >= 0) {
            onChange(filteredAirports[highlightedIndex].code);
            setIsOpen(false);
            setHighlightedIndex(-1);
          }
          break;
        case 'Escape':
          setIsOpen(false);
          setHighlightedIndex(-1);
          inputRef.current?.blur();
          break;
        case 'Tab':
          setIsOpen(false);
          setHighlightedIndex(-1);
          break;
      }
    },
    [isOpen, filteredAirports, highlightedIndex, onChange]
  );

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(e.target as Node)) {
        if (listRef.current && !listRef.current.contains(e.target as Node)) {
          setIsOpen(false);
          setHighlightedIndex(-1);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Reset highlight when query changes
  useEffect(() => {
    setHighlightedIndex(-1);
  }, [query]);

  const handleSelect = (airport: Airport) => {
    onChange(airport.code);
    setQuery('');
    setIsOpen(false);
    setHighlightedIndex(-1);
    inputRef.current?.blur();
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
    setQuery('');
  };

  return (
    <div className={cn('form-group relative', className)}>
      <label htmlFor={label.toLowerCase().replace(/\s+/g, '-')} className="label">
        {label}
        {required && <span className="text-status-error ml-1" aria-hidden="true">*</span>}
      </label>

      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none">
          <Search className="h-5 w-5" aria-hidden="true" />
        </div>

        <input
          ref={inputRef}
          type="text"
          id={label.toLowerCase().replace(/\s+/g, '-')}
          value={selectedAirport ? `${selectedAirport.code} — ${selectedAirport.city}` : query || ''}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
            aria-invalid={error ? 'true' : 'false'}
            aria-expanded={isOpen}
            aria-controls="airport-list"
            aria-autocomplete="list"
            className={cn(
              'input pl-10 pr-12',
              error && 'border-status-error focus:border-status-error focus:ring-status-error/20',
              disabled && 'cursor-not-allowed'
            )}
        />

        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600 dark:hover:text-surface-300"
            aria-label="Clear selection"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        {isOpen && (
          <div
            ref={listRef}
            id="airport-list"
            className="absolute z-[100] top-full left-0 right-0 mt-1 bg-card border border-border rounded-xl shadow-elevated overflow-hidden max-h-96"
            role="listbox"
            aria-label="Airport suggestions"
          >
            {showPopular && !query && (
              <div className="px-3 py-2 border-b border-border">
                <p className="text-xs font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider">
                  Popular destinations
                </p>
              </div>
            )}

            {filteredAirports.length === 0 ? (
              <div className="px-4 py-6 text-center text-surface-500 dark:text-surface-400">
                <MapPin className="h-6 w-6 mx-auto mb-2 opacity-50" aria-hidden="true" />
                <p>No airports found</p>
              </div>
            ) : (
              <ul className="max-h-96 overflow-y-auto" role="list">
                {filteredAirports.map((airport, index) => (
                  <li key={airport.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={index === highlightedIndex}
                      onClick={() => handleSelect(airport)}
                      onMouseEnter={() => setHighlightedIndex(index)}
                      className={cn(
                        'w-full px-4 py-3 text-left transition-colors',
                        index === highlightedIndex
                          ? 'bg-brand-50 dark:bg-brand-900/30'
                          : 'hover:bg-surface-50 dark:hover:bg-surface-800'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                          <Plane className="h-4 w-4 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-surface-900 dark:text-surface-50 truncate">
                            {airport.city}
                          </p>
                          <p className="text-sm text-surface-500 dark:text-surface-400">
                            {airport.name} ({airport.code})
                          </p>
                        </div>
                        {airport.isHub && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-accent-100 text-accent-800 dark:bg-accent-900 dark:text-accent-200">
                            Hub
                          </span>
                        )}
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}