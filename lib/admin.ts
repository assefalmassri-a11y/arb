'use client';
import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import { lessonById } from './lessons';
import { getStory } from './stories';
import { tx, type Locale } from './i18n';

/** Admin data. Every call is checked on the server (is_admin() and row-level security). */

export type Learner = {
  id: string;
  email: string | null;
  username: string | null;
  is_admin: boolean | null;
  created_at: string;
  last_sign_in_at: string | null;
  lessons: number;
  avg_score: number | null;
  last_lesson: string | null;
  last_activity: string | null;
  points: number;
  active_days: number;
};
export type LessonStat = { lesson_id: string; learners: number; avg_score: number; low_scores: number };
export type Report = {
  id: number;
  item_id: string;
  page: string | null;
  note: string | null;
  locale: string | null;
  resolved: boolean;
  created_at: string;
};

/** True once the signed-in user is known to be an admin. */
export function useIsAdmin(): boolean | null {
  const [admin, setAdmin] = useState<boolean | null>(null);
  useEffect(() => {
    const sb = supabase();
    if (!sb) return setAdmin(false);
    const check = (uid: string | undefined) => {
      if (!uid) return setAdmin(false);
      sb.from('profiles')
        .select('is_admin')
        .eq('id', uid)
        .maybeSingle()
        .then(({ data }) => setAdmin(!!data?.is_admin));
    };
    sb.auth.getSession().then(({ data }) => check(data.session?.user.id));
    const { data } = sb.auth.onAuthStateChange((_e, s) => check(s?.user.id));
    return () => data.subscription.unsubscribe();
  }, []);
  return admin;
}

async function rpc<T>(name: string): Promise<T[]> {
  const sb = supabase();
  if (!sb) return [];
  const { data, error } = await sb.rpc(name);
  if (error) throw error;
  return (data ?? []) as T[];
}

export const fetchLearners = () => rpc<Learner>('admin_learners');
export const fetchLessonStats = () => rpc<LessonStat>('admin_lesson_stats');

export async function fetchReports(): Promise<Report[]> {
  const sb = supabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from('content_reports')
    .select('id,item_id,page,note,locale,resolved,created_at')
    .order('resolved')
    .order('created_at', { ascending: false })
    .limit(200);
  if (error) throw error;
  return data as Report[];
}

export async function setReportResolved(id: number, resolved: boolean) {
  const { error } = (await supabase()?.from('content_reports').update({ resolved }).eq('id', id)) ?? {};
  if (error) throw error;
}

export async function deleteReport(id: number) {
  const { error } = (await supabase()?.from('content_reports').delete().eq('id', id)) ?? {};
  if (error) throw error;
}

/** Anyone can send a report; works signed in or not. */
export async function sendReport(itemId: string, note: string, locale: Locale): Promise<boolean> {
  const sb = supabase();
  if (!sb) return false;
  const { error } = await sb.from('content_reports').insert({
    item_id: itemId.slice(0, 200),
    note: note.slice(0, 1000) || null,
    page: window.location.pathname.slice(0, 300),
    locale,
  });
  return !error;
}

/** Readable title for a lesson or story id. */
export function contentTitle(id: string, locale: Locale): string {
  const lesson = lessonById(id);
  if (lesson) return `${lesson.number}. ${tx(lesson.title, locale)}`;
  const test = /^test-level(\d+)$/.exec(id);
  if (test) return `Level ${test[1]} test`;
  const story = getStory(id);
  if (story) return tx(story.title, locale);
  return id;
}

/** Short local date and time. */
export function when(iso: string | null, locale: Locale): string {
  return iso ? new Date(iso).toLocaleString(locale, { dateStyle: 'medium', timeStyle: 'short' }) : '–';
}
