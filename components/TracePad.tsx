'use client';
import { useEffect, useRef, useState } from 'react';
import { AR_FONT, PAD, drawGlyph, drawStrokes, glyphLayout, type Point, type Stroke } from '@/lib/tracing';

function cssVar(el: Element, name: string, fallback: string) {
  return getComputedStyle(el).getPropertyValue(name).trim() || fallback;
}

/**
 * A square drawing area for one letter. Shows the letter faintly as a guide
 * (when `guide` is on) and the learner's strokes on top. Works with finger,
 * pen and mouse (pointer events). Strokes are in PAD × PAD logical pixels.
 */
export default function TracePad({
  char,
  guide,
  strokes,
  onStroke,
  label,
}: {
  char: string;
  guide: boolean;
  strokes: Stroke[];
  /** Called with each finished stroke. */
  onStroke: (s: Stroke) => void;
  label: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const current = useRef<Stroke | null>(null);
  const [fontTick, setFontTick] = useState(0);

  // The guide must use the same font as the check, so wait for it to load.
  useEffect(() => {
    if (typeof document === 'undefined' || !document.fonts) return;
    document.fonts.load(`100px ${AR_FONT}`, char).then(() => setFontTick((n) => n + 1), () => {});
  }, [char]);

  function paint() {
    const c = canvas.current;
    if (!c) return;
    const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
    if (c.width !== PAD * dpr) {
      c.width = PAD * dpr;
      c.height = PAD * dpr;
    }
    const ctx = c.getContext('2d')!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, PAD, PAD);
    // Writing line at the letter's baseline, like on lined paper.
    const { baseline } = glyphLayout(ctx, char);
    ctx.strokeStyle = cssVar(c, '--border', '#ddd');
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 8]);
    ctx.beginPath();
    ctx.moveTo(16, baseline);
    ctx.lineTo(PAD - 16, baseline);
    ctx.stroke();
    ctx.setLineDash([]);
    if (guide) {
      ctx.globalAlpha = 0.22;
      drawGlyph(ctx, char, cssVar(c, '--text', '#000'));
      ctx.globalAlpha = 1;
    }
    const ink = cssVar(c, '--primary', '#0d7c66');
    drawStrokes(ctx, current.current ? [...strokes, current.current] : strokes, ink);
  }

  useEffect(paint);
  useEffect(() => {
    // Repaint when the theme changes (colours come from CSS variables).
    const mo = new MutationObserver(() => paint());
    mo.observe(document.documentElement, { attributes: true });
    return () => mo.disconnect();
  });
  void fontTick;

  function point(e: React.PointerEvent<HTMLCanvasElement>): Point {
    const c = e.currentTarget;
    const r = c.getBoundingClientRect();
    // clientLeft/Top skip the border, so the point matches the drawing.
    return {
      x: ((e.clientX - r.left - c.clientLeft) * PAD) / c.clientWidth,
      y: ((e.clientY - r.top - c.clientTop) * PAD) / c.clientHeight,
    };
  }

  return (
    <canvas
      ref={canvas}
      className="trace-pad"
      role="img"
      aria-label={label}
      onPointerDown={(e) => {
        if (e.button > 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        current.current = [point(e)];
        paint();
      }}
      onPointerMove={(e) => {
        if (!current.current) return;
        const p = point(e);
        const last = current.current[current.current.length - 1];
        if (Math.hypot(p.x - last.x, p.y - last.y) < 1.5) return;
        current.current.push(p);
        paint();
      }}
      onPointerUp={() => {
        if (!current.current) return;
        const s = current.current;
        current.current = null;
        onStroke(s);
      }}
      onPointerCancel={() => {
        current.current = null;
        paint();
      }}
    />
  );
}
