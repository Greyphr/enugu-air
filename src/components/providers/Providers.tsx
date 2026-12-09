/**
 * Providers Wrapper
 * Combines all context providers
 */

'use client';

import { QueryProvider } from './QueryProvider';
import { ThemeProvider } from './ThemeProvider';
import { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <ThemeProvider defaultTheme="system">
        {children}
      </ThemeProvider>
    </QueryProvider>
  );
}