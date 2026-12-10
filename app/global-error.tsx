'use client';
import './globals.css';
import CrashScreen from '@/components/CrashScreen';
import { RECOVER_SCRIPT } from '@/lib/recover';

/** Replaces Next's bare "Application error" page when the root layout itself fails. */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: RECOVER_SCRIPT }} />
      </head>
      <body>
        <main className="container">
          <CrashScreen error={error} />
        </main>
      </body>
    </html>
  );
}
