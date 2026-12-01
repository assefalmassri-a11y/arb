'use client';
import { supabase } from './supabase';
import { loadProgress, save, type Progress } from './progress';

/** Merge server rows into local progress: best score wins, newer review state wins. */
export function merge(local: Progress, lessons: { lesson_id: string; best_score: number; completed_at: string }[], reviews: { item_id: string; stage: number; due_at: string; updated_at: string }[]): Progress {
  const out: Progress = { ...local, lessons: { ...local.lessons }, review: { ...local.review } };
  for (const r of lessons) {
    const cur = out.lessons[r.lesson_id];
    const at = Date.parse(r.completed_at);
    out.lessons[r.lesson_id] = { best: Math.max(cur?.best ?? 0, r.best_score), completedAt: Math.max(cur?.completedAt ?? 0, at) };
  }
  for (const r of reviews) {
    const cur = out.review[r.item_id];
    const t = Date.parse(r.updated_at);
    if (!cur || (cur.t ?? 0) < t) out.review[r.item_id] = { stage: r.stage, due: Date.parse(r.due_at), t };
  }
  return out;
}

export async function pull(userId: string) {
  const sb = supabase();
  if (!sb) return;
  const [l, r] = await Promise.all([
    sb.from('user_progress').select('lesson_id,best_score,completed_at').eq('user_id', userId),
    sb.from('review_items').select('item_id,stage,due_at,updated_at').eq('user_id', userId),
  ]);
  if (l.error || r.error) throw l.error ?? r.error;
  save(merge(loadProgress(), l.data ?? [], r.data ?? []));
}

export async function push(userId: string) {
  const sb = supabase();
  if (!sb) return;
  const p = loadProgress();
  const lessons = Object.entries(p.lessons).map(([lesson_id, v]) => ({
    user_id: userId,
    lesson_id,
    best_score: v.best,
    completed_at: new Date(v.completedAt).toISOString(),
    updated_at: new Date().toISOString(),
  }));
  const reviews = Object.entries(p.review).map(([item_id, v]) => ({
    user_id: userId,
    item_id,
    stage: v.stage,
    due_at: new Date(v.due).toISOString(),
    updated_at: new Date(v.t ?? Date.now()).toISOString(),
  }));
  if (lessons.length) {
    const { error } = await sb.from('user_progress').upsert(lessons);
    if (error) throw error;
  }
  if (reviews.length) {
    const { error } = await sb.from('review_items').upsert(reviews);
    if (error) throw error;
  }
}
