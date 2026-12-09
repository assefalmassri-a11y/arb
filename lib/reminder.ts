'use client';
import { BASE } from './base';
import { dayKey } from './progress';

/**
 * Daily study reminder, two ways:
 * 1. A calendar event (.ics) that repeats every day: works on every phone and computer.
 * 2. A notification from the service worker (periodic background sync), only where
 *    the browser supports it (installed app on Chrome/Edge for Android and desktop).
 *    It fires once a day after the chosen hour, and only if no study happened that day.
 */

const KEY = 'awm-reminder';
export type Reminder = { hour: number; notify: boolean };

export function loadReminder(): Reminder | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) || 'null');
  } catch {
    return null;
  }
}

function pad(n: number) {
  return String(n).padStart(2, '0');
}

/** Downloads a daily repeating calendar event at `hour`:00 local time. */
export function downloadCalendar(hour: number, title: string, body: string) {
  const now = new Date();
  const start = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}T${pad(hour)}0000`;
  const end = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}T${pad(hour)}1500`;
  const url = `${window.location.origin}${BASE}/`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Arabic With Me//Reminder//EN',
    'BEGIN:VEVENT',
    `UID:awm-daily-${Date.now()}@arabic-with-me`,
    `DTSTAMP:${now.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    'RRULE:FREQ=DAILY',
    `SUMMARY:${title}`,
    `DESCRIPTION:${body} ${url}`,
    `URL:${url}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${title}`,
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = 'arabic-reminder.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

type PeriodicSync = { register(tag: string, o: { minInterval: number }): Promise<void>; unregister(tag: string): Promise<void> };
const syncOf = (r: ServiceWorkerRegistration) => (r as ServiceWorkerRegistration & { periodicSync?: PeriodicSync }).periodicSync;

/** Whether this browser can show the daily notification. */
export async function canNotify(): Promise<boolean> {
  if (!('serviceWorker' in navigator) || !('Notification' in window)) return false;
  const reg = await navigator.serviceWorker.getRegistration();
  return !!reg && !!syncOf(reg);
}

/** Sends the reminder settings to the service worker, which keeps them in its cache. */
async function tellWorker(msg: Record<string, unknown>) {
  const reg = await navigator.serviceWorker?.getRegistration();
  reg?.active?.postMessage(msg);
}

/** Turns the notification on at `hour`. Returns false if permission or support is missing. */
export async function enableNotify(hour: number, title: string, body: string): Promise<boolean> {
  if (!(await canNotify())) return false;
  if ((await Notification.requestPermission()) !== 'granted') return false;
  const reg = await navigator.serviceWorker.getRegistration();
  try {
    await syncOf(reg!)!.register('daily-reminder', { minInterval: 60 * 60 * 1000 });
  } catch {
    return false;
  }
  await tellWorker({ type: 'reminder', hour, title, body });
  localStorage.setItem(KEY, JSON.stringify({ hour, notify: true } satisfies Reminder));
  return true;
}

export async function disableNotify() {
  const reg = await navigator.serviceWorker?.getRegistration();
  if (reg) await syncOf(reg)?.unregister('daily-reminder').catch(() => {});
  await tellWorker({ type: 'reminder', hour: null });
  const r = loadReminder();
  localStorage.setItem(KEY, JSON.stringify({ hour: r?.hour ?? 19, notify: false } satisfies Reminder));
}

/** Call after any study: the worker skips today's reminder. */
export function markStudiedToday() {
  tellWorker({ type: 'studied', day: dayKey() }).catch(() => {});
}
