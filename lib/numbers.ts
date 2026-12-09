/**
 * Numbers 1–100 and clock times in Standard Arabic, fully vowelled.
 * Counting form (masculine, nominative), as used when reading a number aloud.
 * Draft content: needs review by an Arabic teacher.
 */

const UNITS = ['', 'وَاحِدٌ', 'اثْنَانِ', 'ثَلَاثَةٌ', 'أَرْبَعَةٌ', 'خَمْسَةٌ', 'سِتَّةٌ', 'سَبْعَةٌ', 'ثَمَانِيَةٌ', 'تِسْعَةٌ', 'عَشَرَةٌ'];
const UNITS_L = ['', 'wāḥid', 'ithnān', 'thalātha', 'arbaʿa', 'khamsa', 'sitta', 'sabʿa', 'thamāniya', 'tisʿa', 'ʿashara'];
const TEENS = ['', 'أَحَدَ عَشَرَ', 'اثْنَا عَشَرَ', 'ثَلَاثَةَ عَشَرَ', 'أَرْبَعَةَ عَشَرَ', 'خَمْسَةَ عَشَرَ', 'سِتَّةَ عَشَرَ', 'سَبْعَةَ عَشَرَ', 'ثَمَانِيَةَ عَشَرَ', 'تِسْعَةَ عَشَرَ'];
const TEENS_L = ['', 'aḥada ʿashar', 'ithnā ʿashar', 'thalāthata ʿashar', 'arbaʿata ʿashar', 'khamsata ʿashar', 'sittata ʿashar', 'sabʿata ʿashar', 'thamāniyata ʿashar', 'tisʿata ʿashar'];
const TENS = ['', '', 'عِشْرُونَ', 'ثَلَاثُونَ', 'أَرْبَعُونَ', 'خَمْسُونَ', 'سِتُّونَ', 'سَبْعُونَ', 'ثَمَانُونَ', 'تِسْعُونَ'];
const TENS_L = ['', '', 'ʿishrūn', 'thalāthūn', 'arbaʿūn', 'khamsūn', 'sittūn', 'sabʿūn', 'thamānūn', 'tisʿūn'];

/** Arabic-Indic digits: 47 → ٤٧. */
export function arDigits(n: number | string): string {
  return String(n).replace(/[0-9]/g, (c) => '٠١٢٣٤٥٦٧٨٩'[Number(c)]);
}

/** 1–100 in words: 21 → وَاحِدٌ وَعِشْرُونَ. */
export function numberWord(n: number): string {
  if (n === 100) return 'مِئَةٌ';
  if (n <= 10) return UNITS[n];
  if (n < 20) return TEENS[n - 10];
  const u = n % 10;
  const t = Math.floor(n / 10);
  return u ? `${UNITS[u]} وَ${TENS[t]}` : TENS[t];
}

export function numberLatin(n: number): string {
  if (n === 100) return 'miʾa';
  if (n <= 10) return UNITS_L[n];
  if (n < 20) return TEENS_L[n - 10];
  const u = n % 10;
  const t = Math.floor(n / 10);
  return u ? `${UNITS_L[u]} wa-${TENS_L[t]}` : TENS_L[t];
}

/* ---------- Clock ---------- */

const HOURS = ['', 'الْوَاحِدَةُ', 'الثَّانِيَةُ', 'الثَّالِثَةُ', 'الرَّابِعَةُ', 'الْخَامِسَةُ', 'السَّادِسَةُ', 'السَّابِعَةُ', 'الثَّامِنَةُ', 'التَّاسِعَةُ', 'الْعَاشِرَةُ', 'الْحَادِيَةَ عَشْرَةَ', 'الثَّانِيَةَ عَشْرَةَ'];
const HOURS_L = ['', 'al-wāḥida', 'ath-thāniya', 'ath-thālitha', 'ar-rābiʿa', 'al-khāmisa', 'as-sādisa', 'as-sābiʿa', 'ath-thāmina', 'at-tāsiʿa', 'al-ʿāshira', 'al-ḥādiyata ʿashrata', 'ath-thāniyata ʿashrata'];

/** Minutes this course teaches: o’clock, quarter past, half past, quarter to. */
export const CLOCK_MINUTES = [0, 15, 30, 45] as const;
export type ClockMinute = (typeof CLOCK_MINUTES)[number];

const next = (h: number) => (h % 12) + 1;

/** 4:30 → السَّاعَةُ الرَّابِعَةُ وَالنِّصْفُ. Hour 1–12. */
export function timeWord(h: number, m: ClockMinute): string {
  const base = 'السَّاعَةُ ';
  if (m === 0) return base + HOURS[h];
  if (m === 15) return `${base}${HOURS[h]} وَالرُّبْعُ`;
  if (m === 30) return `${base}${HOURS[h]} وَالنِّصْفُ`;
  return `${base}${HOURS[next(h)]} إِلَّا رُبْعًا`;
}

export function timeLatin(h: number, m: ClockMinute): string {
  const base = 'as-sāʿa ';
  if (m === 0) return base + HOURS_L[h];
  if (m === 15) return `${base}${HOURS_L[h]} wa-r-rubʿ`;
  if (m === 30) return `${base}${HOURS_L[h]} wa-n-niṣf`;
  return `${base}${HOURS_L[next(h)]} illā rubʿan`;
}

/** 4:30 → "4:30". */
export const clock = (h: number, m: number) => `${h}:${String(m).padStart(2, '0')}`;
