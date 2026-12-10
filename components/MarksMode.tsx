'use client';
import { useEffect } from 'react';
import { MARKS, autoAdvance, stripMarks, useMarksMode } from '@/lib/marks';
import { useProgress } from '@/lib/progress';

/** Text nodes changed here, with their text as rendered, so turning the marks back on restores them. */
const original = new WeakMap<Text, string>();
const changed = new Set<Text>();

const keep = (n: Node) => !!n.parentElement?.closest('[data-marks]');

function strip(n: Text) {
  const s = n.data;
  MARKS.lastIndex = 0;
  if (!MARKS.test(s) || keep(n)) return;
  original.set(n, s);
  changed.add(n);
  n.data = stripMarks(s);
}

function stripAll(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) return strip(root as Text);
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) strip(n as Text);
}

function restoreAll() {
  for (const n of changed) {
    const s = original.get(n);
    if (s !== undefined && n.isConnected) n.data = s;
  }
  changed.clear();
}

/**
 * Hides the vowel marks across the page while the "plain" mode is on
 * (see lib/marks.ts). It edits only the text shown, never the data, so
 * answers, audio and pronunciation checks still use the full text.
 */
export default function MarksMode() {
  const mode = useMarksMode();
  const progress = useProgress();
  useEffect(() => {
    if (progress) autoAdvance(progress.lessons);
  }, [progress]);
  useEffect(() => {
    if (mode !== 'plain') {
      restoreAll();
      return;
    }
    const root = document.querySelector('.app') ?? document.body;
    stripAll(root);
    const obs = new MutationObserver((list) => {
      for (const m of list) {
        if (m.type === 'characterData') strip(m.target as Text);
        else m.addedNodes.forEach(stripAll);
      }
    });
    obs.observe(root, { subtree: true, childList: true, characterData: true });
    return () => obs.disconnect();
  }, [mode]);
  return null;
}
