'use client';
import { useState } from 'react';
import { t, type Locale } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';
import { MIN_PASSWORD } from '@/lib/auth';

/** Lets a signed-in user set a new password (opens from a small link). */
export default function ChangePassword({ locale }: { locale: Locale }) {
  const d = t(locale);
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<'idle' | 'ok' | 'error'>('idle');
  const sb = supabase();
  if (!sb) return null;
  if (!open) {
    return (
      <button className="linklike small" onClick={() => setOpen(true)}>
        {d.changePassword}
      </button>
    );
  }
  return (
    <form
      className="signin"
      onSubmit={async (e) => {
        e.preventDefault();
        const { error } = await sb.auth.updateUser({ password });
        setStatus(error ? 'error' : 'ok');
        if (!error) setPassword('');
      }}
    >
      <label>
        <span className="sr-only">{d.newPassword}</span>
        <input type="password" required minLength={MIN_PASSWORD} autoComplete="new-password" placeholder={d.newPassword} value={password} onChange={(e) => setPassword(e.target.value)} dir="ltr" />
      </label>
      <button className="btn primary" type="submit">
        {d.changePassword}
      </button>
      {status === 'ok' && <p className="small">{d.passwordChanged}</p>}
      {status === 'error' && <p className="small">{d.passwordFailed}</p>}
    </form>
  );
}
