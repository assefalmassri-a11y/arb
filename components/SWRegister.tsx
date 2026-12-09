'use client';
import { useEffect } from 'react';
import { initOffline } from '@/lib/offline';
import { markStudiedToday } from '@/lib/reminder';
import { loadProgress, stats } from '@/lib/progress';

/** Starts offline support and install handling (see lib/offline.ts), and tells the
 *  daily reminder (lib/reminder.ts) when the learner has already studied today. */
export default function SWRegister() {
  useEffect(() => initOffline(), []);
  useEffect(() => {
    const check = () => {
      if (stats(loadProgress()).today > 0) markStudiedToday();
    };
    check();
    window.addEventListener('awm-progress', check);
    return () => window.removeEventListener('awm-progress', check);
  }, []);
  return null;
}
