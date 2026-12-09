'use client';
import { KEY_ROWS } from '@/lib/dictation';

/** On-screen Arabic letters, plus space, delete and clear. */
export default function ArabicKeyboard({
  onKey,
  onDelete,
  onClear,
  labels,
  disabled = false,
}: {
  onKey: (k: string) => void;
  onDelete: () => void;
  onClear: () => void;
  labels: { space: string; del: string; clear: string };
  disabled?: boolean;
}) {
  return (
    <div className="ar-keyboard" dir="rtl" role="group">
      {KEY_ROWS.map((row, i) => (
        <div key={i} className="kb-row">
          {row.map((k) => (
            <button key={k} type="button" className="kb-key" lang="ar" disabled={disabled} onClick={() => onKey(k)}>
              {k}
            </button>
          ))}
        </div>
      ))}
      <div className="kb-row">
        <button type="button" className="kb-key wide" disabled={disabled} onClick={onClear}>
          {labels.clear}
        </button>
        <button type="button" className="kb-key space" disabled={disabled} onClick={() => onKey(' ')}>
          {labels.space}
        </button>
        <button type="button" className="kb-key wide" disabled={disabled} onClick={onDelete} aria-label={labels.del}>
          ⌫
        </button>
      </div>
    </div>
  );
}
