'use client';
import { setMarksMode, useMarksMode } from '@/lib/marks';

/** Switches the vowel marks on (advanced) or off (beginner) across the site. */
export default function MarksToggle({ onLabel, offLabel }: { onLabel: string; offLabel: string }) {
  const on = useMarksMode() === 'marks';
  const label = on ? onLabel : offLabel;
  return (
    <button
      type="button"
      className={`speed-btn marks-btn${on ? ' on' : ''}`}
      aria-pressed={on}
      aria-label={label}
      title={label}
      onClick={() => setMarksMode(on ? 'plain' : 'marks')}
      data-marks
    >
      <span className="ar" lang="ar" aria-hidden="true">
        {on ? 'حَرَكَات' : 'حركات'}
      </span>
    </button>
  );
}
