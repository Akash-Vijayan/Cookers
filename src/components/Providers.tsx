'use client';

import React from 'react';
import { QuoteProvider } from '@/context/QuoteContext';

/**
 * Providers mounted on every public page.
 *
 * AuthProvider is intentionally NOT here — it fetches /api/auth/me on mount and
 * is only consumed by the admin area, so it is mounted from the admin layout
 * instead (see src/app/(admin)/admin/layout.tsx).
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  return <QuoteProvider>{children}</QuoteProvider>;
}
