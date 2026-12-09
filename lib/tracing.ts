import { ALPHABET, type Letter } from './alphabet';

/**
 * Letter writing practice: the learner draws a letter with a finger or the
 * mouse, and we compare the drawing with the letter as the Arabic font draws it.
 *
 * Both are turned into coarse grids of cells (GRID × GRID). We then check:
 * - coverage: how much of the letter the ink went over,
 * - precision: how much of the ink stayed on the letter,
 * - parts: every separate part of the letter (the body and each dot or group
 *   of dots) was drawn, so ب, ت and ث are told apart,
 * - extra marks: no more separate marks than the letter has.
 * In "from memory" mode the drawing is first moved and scaled onto the letter,
 * so it does not have to be in the same place or size.
 */

export type Point = { x: number; y: number };
export type Stroke = Point[];
export type Mode = 'trace' | 'memory';

/** Size of the drawing area in logical pixels. The canvas is scaled to fit the screen. */
export const PAD = 320;
export const GRID = 80;
const CELL = PAD / GRID;
/** Ink width in logical pixels: about as thick as the letter's own strokes. */
export const INK_WIDTH = 15;
export const AR_FONT = '"Noto Naskh Arabic", "Geeza Pro", "Damascus", Tahoma, serif';

/** Progress id for a letter, the same id the alphabet lessons use. */
export const writeId = (l: Letter) => `write-${l.nameLatin.replace(/ʾ$/, '')}`;
export const letterAt = (i: number) => ALPHABET[((i % ALPHABET.length) + ALPHABET.length) % ALPHABET.length];

type Mask = Uint8Array;

/** Where and how big the letter is drawn, centred in the PAD × PAD box. */
export function glyphLayout(ctx: CanvasRenderingContext2D, char: string) {
  ctx.direction = 'ltr'; // a single glyph: keeps the bounding-box maths simple
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  let size = PAD * 0.8;
  ctx.font = `${size}px ${AR_FONT}`;
  let m = ctx.measureText(char);
  const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
  const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  const fit = Math.min(1, (PAD * 0.72) / Math.max(w, 1), (PAD * 0.72) / Math.max(h, 1));
  if (fit < 1) {
    size *= fit;
    ctx.font = `${size}px ${AR_FONT}`;
    m = ctx.measureText(char);
  }
  // Centre the glyph's ink box, not its advance box.
  const x = PAD / 2 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
  const baseline = PAD / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  return { font: ctx.font, x, baseline };
}

/** Draws the letter. Used for both the guide and the check, so they always match. */
export function drawGlyph(ctx: CanvasRenderingContext2D, char: string, color: string) {
  const { x, baseline } = glyphLayout(ctx, char);
  ctx.fillStyle = color;
  ctx.fillText(char, x, baseline);
}

export function drawStrokes(ctx: CanvasRenderingContext2D, strokes: Stroke[], color: string, width = INK_WIDTH) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const s of strokes) {
    if (s.length === 1) {
      ctx.beginPath();
      ctx.arc(s[0].x, s[0].y, width / 2, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.beginPath();
    ctx.moveTo(s[0].x, s[0].y);
    for (let i = 1; i < s.length; i++) ctx.lineTo(s[i].x, s[i].y);
    ctx.stroke();
  }
}

function offscreen(): CanvasRenderingContext2D {
  const c = document.createElement('canvas');
  c.width = PAD;
  c.height = PAD;
  return c.getContext('2d', { willReadFrequently: true })!;
}

/** A cell is "on" when enough of its pixels are drawn. */
function toMask(ctx: CanvasRenderingContext2D, minFill = 0.25): Mask {
  const { data } = ctx.getImageData(0, 0, PAD, PAD);
  const m = new Uint8Array(GRID * GRID);
  for (let gy = 0; gy < GRID; gy++) {
    for (let gx = 0; gx < GRID; gx++) {
      let sum = 0;
      for (let y = gy * CELL; y < (gy + 1) * CELL; y++) {
        for (let x = gx * CELL; x < (gx + 1) * CELL; x++) sum += data[(y * PAD + x) * 4 + 3];
      }
      if (sum / (CELL * CELL * 255) >= minFill) m[gy * GRID + gx] = 1;
    }
  }
  return m;
}

function dilate(m: Mask, r: number): Mask {
  const out = new Uint8Array(m.length);
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      if (!m[y * GRID + x]) continue;
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          if (dx * dx + dy * dy > r * r + r) continue;
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < GRID && ny < GRID) out[ny * GRID + nx] = 1;
        }
      }
    }
  }
  return out;
}

/** Separate parts (8-connected), ignoring specks smaller than minSize cells. */
function components(m: Mask, minSize = 3): number[][] {
  const seen = new Uint8Array(m.length);
  const parts: number[][] = [];
  for (let i = 0; i < m.length; i++) {
    if (!m[i] || seen[i]) continue;
    const part: number[] = [];
    const stack = [i];
    seen[i] = 1;
    while (stack.length) {
      const c = stack.pop()!;
      part.push(c);
      const cx = c % GRID;
      const cy = (c - cx) / GRID;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = cx + dx;
          const ny = cy + dy;
          if (nx < 0 || ny < 0 || nx >= GRID || ny >= GRID) continue;
          const n = ny * GRID + nx;
          if (m[n] && !seen[n]) {
            seen[n] = 1;
            stack.push(n);
          }
        }
      }
    }
    if (part.length >= minSize) parts.push(part);
  }
  return parts;
}

function count(m: Mask) {
  let n = 0;
  for (let i = 0; i < m.length; i++) n += m[i];
  return n;
}

function overlap(a: Mask, b: Mask) {
  let n = 0;
  for (let i = 0; i < a.length; i++) if (a[i] && b[i]) n++;
  return n;
}

function bbox(strokes: Stroke[], pad: number) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const s of strokes) for (const p of s) {
    x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y);
  }
  return { x0: x0 - pad, y0: y0 - pad, x1: x1 + pad, y1: y1 + pad };
}

function maskBox(m: Mask) {
  let x0 = GRID, y0 = GRID, x1 = -1, y1 = -1;
  for (let i = 0; i < m.length; i++) {
    if (!m[i]) continue;
    const x = i % GRID;
    const y = (i - x) / GRID;
    x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
  }
  return { x0: x0 * CELL, y0: y0 * CELL, x1: (x1 + 1) * CELL, y1: (y1 + 1) * CELL };
}

/** Moves and scales the drawing so its box matches the letter's box (keeping its shape). */
function fitTo(strokes: Stroke[], target: { x0: number; y0: number; x1: number; y1: number }): Stroke[] {
  const b = bbox(strokes, INK_WIDTH / 2);
  const bw = b.x1 - b.x0, bh = b.y1 - b.y0;
  const tw = target.x1 - target.x0, th = target.y1 - target.y0;
  const s = Math.max(tw, th) / Math.max(bw, bh, 1);
  const cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
  const tx = (target.x0 + target.x1) / 2, ty = (target.y0 + target.y1) / 2;
  return strokes.map((st) => st.map((p) => ({ x: tx + (p.x - cx) * s, y: ty + (p.y - cy) * s })));
}

export type Problem = 'empty' | 'missing' | 'dots' | 'outside' | 'extra';
export type Result = {
  ok: boolean;
  /** 1–3 when ok, else 0. */
  stars: number;
  coverage: number;
  precision: number;
  problem?: Problem;
};

/**
 * reach/slack: how many cells of leeway for ink and letter. Dots are checked
 * more strictly (closer reach, more of them covered), so ت is not accepted for ث.
 */
const RULES: Record<Mode, { reach: number; slack: number; coverage: number; precision: number; body: number; dot: number }> = {
  trace: { reach: 2, slack: 3, coverage: 0.72, precision: 0.8, body: 0.35, dot: 0.8 },
  memory: { reach: 3, slack: 4, coverage: 0.6, precision: 0.7, body: 0.25, dot: 0.65 },
};

/** Scores a drawing of `char`. Needs a browser (canvas). */
export function checkDrawing(char: string, strokes: Stroke[], mode: Mode): Result {
  const none: Result = { ok: false, stars: 0, coverage: 0, precision: 0 };
  if (!strokes.some((s) => s.length)) return { ...none, problem: 'empty' };

  const g = offscreen();
  drawGlyph(g, char, '#000');
  const glyph = toMask(g);
  const parts = components(glyph);

  const rule = RULES[mode];
  const placed = mode === 'memory' ? fitTo(strokes, maskBox(glyph)) : strokes;
  const k = offscreen();
  drawStrokes(k, placed, '#000');
  const ink = toMask(k, 0.15);

  const inkNear = dilate(ink, rule.reach);
  const glyphNear = dilate(glyph, rule.slack);
  const coverage = overlap(glyph, inkNear) / Math.max(count(glyph), 1);
  const precision = overlap(ink, glyphNear) / Math.max(count(ink), 1);
  const inkClose = dilate(ink, 1);
  const bodySize = Math.max(...parts.map((p) => p.length));
  const hit = (p: number[], near: Mask) => p.filter((c) => near[c]).length / p.length;
  const missedBody = parts.some((p) => p.length === bodySize && hit(p, inkNear) < rule.body);
  const missedSmall = parts.some((p) => p.length < bodySize && hit(p, inkClose) < rule.dot);
  const inkParts = components(ink, 2).length;

  let problem: Problem | undefined;
  if (missedBody || coverage < rule.coverage) problem = missedSmall && !missedBody && coverage >= rule.coverage - 0.1 ? 'dots' : 'missing';
  else if (missedSmall) problem = 'dots';
  else if (precision < rule.precision) problem = 'outside';
  else if (inkParts > parts.length) problem = 'extra';

  if (problem) return { ok: false, stars: 0, coverage, precision, problem };
  const score = Math.min(coverage, precision);
  const stars = score >= 0.92 ? 3 : score >= 0.82 ? 2 : 1;
  return { ok: true, stars, coverage, precision };
}
