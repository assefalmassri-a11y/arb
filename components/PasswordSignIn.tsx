'use client';
import { useState } from 'react';
import { t, type Locale } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';
import { loginEmail } from '@/lib/auth';

/** Sign-in with a username (or email) and password, for accounts that have one, such as admins. */
export default function PasswordSignIn({ locale }: { locale: Locale }) {
  const d = t(locale);
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const sb = supabase();
  if (!sb) return null;
  return (
    <form
      className="signin"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        const { error } = await sb.auth.signInWithPassword({ email: loginEmail(user), password });
        setBusy(false);
        setFailed(!!error);
      }}
    >
      <label>
        <span className="sr-only">{d.usernameLabel}</span>
        <input required autoComplete="username" placeholder={d.usernameLabel} value={user} onChange={(e) => setUser(e.target.value)} dir="ltr" />
      </label>
      <label>
        <span className="sr-only">{d.passwordLabel}</span>
        <input type="password" required autoComplete="current-password" placeholder={d.passwordLabel} value={password} onChange={(e) => setPassword(e.target.value)} dir="ltr" />
      </label>
      <button className="btn primary" type="submit" disabled={busy}>
        {d.signInBtn}
      </button>
      {failed && <p className="small">{d.signInFailed}</p>}
    </form>
  );
}
