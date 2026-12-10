'use client';
import { useSyncExternalStore } from 'react';
import { BASE } from './base';

/**
 * Offline and install state for the whole app, shared by every component that
 * shows it. The service worker (public/sw.js) does the caching; this file asks
 * it to save the learner's language and audio, and listens to its progress.
 */
export type OfflineState = {
  online: boolean;
  /** Files saved so far while a download runs, else null. */
  progress: { done: number; total: number } | null;
  ready: boolean;
  failed: boolean;
  /** The browser offered its own install prompt (Android, desktop Chrome/Edge). */
  canInstall: boolean;
  /** Running as an installed app. */
  installed: boolean;
  /** iPhone/iPad Safari: install is manual, through the Share menu. */
  ios: boolean;
  updateReady: boolean;
};

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

const READY_KEY = 'awm-offline-ready';
const SERVER: OfflineState = { online: true, progress: null, ready: false, failed: false, canInstall: false, installed: false, ios: false, updateReady: false };

let state = SERVER;
let installPrompt: InstallPrompt | null = null;
let waiting: ServiceWorker | null = null;
let started = false;
const subs = new Set<() => void>();

function set(patch: Partial<OfflineState>) {
  state = { ...state, ...patch };
  subs.forEach((f) => f());
}

function readyLocales(): string[] {
  try {
    return JSON.parse(localStorage.getItem(READY_KEY) || '[]');
  } catch {
    return [];
  }
}

function onMessage(e: MessageEvent) {
  const m = e.data || {};
  if (m.type === 'offline-progress') set({ progress: m.done < m.total ? { done: m.done, total: m.total } : null });
  if (m.type === 'offline-ready') {
    try {
      localStorage.setItem(READY_KEY, JSON.stringify([...new Set([...readyLocales(), m.locale])]));
    } catch {
      /* private mode */
    }
    set({ progress: null, ready: true, failed: false });
  }
  if (m.type === 'offline-failed') set({ progress: null, failed: true });
}

function watchWaiting(reg: ServiceWorkerRegistration) {
  const check = () => {
    // Only an update counts: the first worker installs with nothing to replace.
    if (reg.waiting && navigator.serviceWorker.controller) {
      waiting = reg.waiting;
      set({ updateReady: true });
    }
  };
  check();
  reg.addEventListener('updatefound', () => reg.installing?.addEventListener('statechange', check));
}

/** Registers the service worker and starts listening. Called once from the root layout. */
export function initOffline() {
  if (started || typeof window === 'undefined') return;
  started = true;
  const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  set({ online: navigator.onLine, installed: standalone, ios: ios && !standalone });
  window.addEventListener('online', () => set({ online: true }));
  window.addEventListener('offline', () => set({ online: false }));
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installPrompt = e as InstallPrompt;
    set({ canInstall: true });
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    set({ canInstall: false, installed: true });
  });
  if (!('serviceWorker' in navigator) || process.env.NODE_ENV !== 'production') return;
  navigator.serviceWorker.addEventListener('message', onMessage);
  // The worker takes over as soon as a new version is saved (public/sw.js);
  // offer a reload so this page moves to it too.
  const hadWorker = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadWorker) set({ updateReady: true });
  });
  navigator.serviceWorker.register(`${BASE}/sw.js`, { scope: `${BASE}/` }).then(watchWaiting).catch(() => {});
  // Ask the browser not to clear the saved lessons when space runs low.
  navigator.storage?.persist?.().catch(() => {});
}

/**
 * Saves this language's pages and all audio for offline use (only changed files
 * are downloaded). Runs on its own unless the device asks to save data.
 */
export function prepareOffline(locale: string, force = false) {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator) || process.env.NODE_ENV !== 'production') return;
  const known = readyLocales().includes(locale);
  if (known) set({ ready: true });
  const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
  if (!force && saveData && !known) return;
  if (!navigator.onLine) return;
  set({ failed: false });
  navigator.serviceWorker.ready.then((reg) => reg.active?.postMessage({ type: 'cache-locale', locale })).catch(() => {});
}

/** Shows the browser's install prompt, where it has one. */
export async function installApp() {
  if (!installPrompt) return;
  await installPrompt.prompt();
  await installPrompt.userChoice.catch(() => null);
  installPrompt = null;
  set({ canInstall: false });
}

/** Switches to the new version and reloads. */
export function applyUpdate() {
  if (!waiting) return location.reload();
  navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
  waiting.postMessage({ type: 'skip-waiting' });
}

export function useOffline(): OfflineState {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => state,
    () => SERVER,
  );
}
