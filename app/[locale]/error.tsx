'use client';
import CrashScreen from '@/components/CrashScreen';

/** A page failed: keep the header and offer a way back instead of a blank screen. */
export default function PageError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <CrashScreen error={error} retry={reset} />;
}
