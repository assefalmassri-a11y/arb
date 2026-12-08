import type { Metadata, Viewport } from 'next';
import './globals.css';
import SWRegister from '@/components/SWRegister';
import { BASE } from '@/lib/base';

export const metadata: Metadata = {
  title: 'Arabic With Me · عربي معي',
  description: 'Learn spoken Syrian Arabic from zero, with short lessons, the alphabet and spaced review.',
  manifest: `${BASE}/manifest.webmanifest`,
  icons: { icon: `${BASE}/icons/icon.svg`, apple: `${BASE}/icons/icon-192.png` },
  appleWebApp: { capable: true, title: 'عربي معي', statusBarStyle: 'default' },
};

export const viewport: Viewport = {
  themeColor: '#1f7a4d',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        <SWRegister />
      </body>
    </html>
  );
}
