// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Godha Foundation contributors.

import type { Metadata, Viewport } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dev.godha.innvt.in';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Godha (ഗോദ) — Achieve Beyond Your Imagination',
  description:
    'Local-first end-to-end sports training centres, on-device AI biomechanics across 22 Indian languages, Escores ISSF 10.9 championship precision, Godha Connect partner federation operations, and dual-key Ed25519 Folium verifiable athletic credentials.',
  icons: {
    icon: [{ url: '/brand/godha-logo.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    title: 'Godha (ഗോദ) — Achieve Beyond Your Imagination',
    description:
      'End-to-end sports training centres, athlete development, Escores ISSF 10.9 precision championship operations, and Godha Connect — local-first and offline by default.',
    url: siteUrl,
    siteName: 'Godha',
    type: 'website',
  },
};

export const viewport: Viewport = {
  colorScheme: 'dark light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <div className="ambient-orbs" aria-hidden="true" />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
