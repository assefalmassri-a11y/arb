'use client';
import { useEffect, useState, type ReactNode } from 'react';

/**
 * A card that opens and closes from its header row: icon, title, one-line status
 * and a chevron. Closed by default; the open state is remembered per `id`.
 */
export default function Panel({
  id,
  icon,
  title,
  status,
  tone = 'neutral',
  children,
}: {
  id: string;
  icon: ReactNode;
  title: string;
  status?: ReactNode;
  tone?: 'neutral' | 'good' | 'warn';
  children: ReactNode;
}) {
  const key = `awm-panel-${id}`;
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(localStorage.getItem(key) === '1'), [key]);
  const toggle = () => {
    setOpen(!open);
    try {
      localStorage.setItem(key, open ? '0' : '1');
    } catch {
      /* storage unavailable */
    }
  };
  return (
    <section className={`panel ${open ? 'open' : ''}`}>
      <button type="button" className="panel-head" aria-expanded={open} aria-controls={`${key}-body`} onClick={toggle}>
        <span className={`panel-icon ${tone}`} aria-hidden>
          {icon}
        </span>
        <span className="panel-titles">
          <span className="panel-title">{title}</span>
          {status && <span className="panel-status">{status}</span>}
        </span>
        <span className="panel-chevron" aria-hidden>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>
      <div className="panel-body" id={`${key}-body`} hidden={!open}>
        {children}
      </div>
    </section>
  );
}
