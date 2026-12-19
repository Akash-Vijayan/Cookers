import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// The login page itself is a client component ('use client'), and Next.js
// only collects `metadata` from server files — so the noindex lives here,
// on the /admin/login segment layout.
// NOTE: robots.txt also blocks /admin/, so Google never reads this tag while
// the block is in place; it is a safeguard only (see src/app/robots.ts).
export const metadata: Metadata = {
  title: 'Admin Login',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLoginLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
