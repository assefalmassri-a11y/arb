'use client';
import { useEffect } from 'react';
import { initOffline } from '@/lib/offline';

/** Starts offline support and install handling (see lib/offline.ts). */
export default function SWRegister() {
  useEffect(() => initOffline(), []);
  return null;
}
