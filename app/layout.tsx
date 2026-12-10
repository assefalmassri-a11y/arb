import type { Metadata, Viewport } from 'next';
import './globals.css';
import './practice.css';
import './badges.css';
import './reading.css';
import SWRegister from '@/components/SWRegister';
import { BASE } from '@/lib/base';
import { RECOVER_SCRIPT } from '@/lib/recover';

export const metadata: Metadata = {
  title: 'Arabic With Me · عربي معي',
  description: 'Learn Standard Arabic (Fusha) from zero, with short lessons, the alphabet and spaced review.',
  manifest: `${BASE}/manifest.webmanifest`,
  icons: { icon: `${BASE}/icons/icon.svg`, apple: `${BASE}/icons/icon-192.png` },
  appleWebApp: { capable: true, title: 'عربي معي', statusBarStyle: 'default' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0d7c66' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1512' },
  ],
  width: 'device-width',
  initialScale: 1,
};

/** Applies the saved light/dark choice before first paint, so the page never flashes. */
const THEME_SCRIPT = `try{var t=localStorage.getItem('awm-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: RECOVER_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Noto+Kufi+Arabic:wght@500;700&display=swap"
        />
      </head>
      <body>
        {children}
        <SWRegister />
      </body>
    </html>
  );
}
