'use client';
import { useEffect, useRef, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { t, type Locale } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';
import { pull, push } from '@/lib/sync';
import { loadProgress, resetProgress, save } from '@/lib/progress';
import { useOffline } from '@/lib/offline';
import { displayName } from '@/lib/auth';
import PasswordSignIn from './PasswordSignIn';
import ChangePassword from './ChangePassword';
import AdminPanel from './AdminPanel';
import Panel from './Panel';

/** Sign-in (email link, or username + password) and two-way progress sync. Renders nothing without Supabase settings. */
export default function Account({ locale }: { locale: Locale }) {
  const d = t(locale);
  const sb = supabase();
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sent' | 'ok' | 'error'>('idle');
  const [withPassword, setWithPassword] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { online } = useOffline();

  useEffect(() => {
    if (!sb) return;
    sb.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, [sb]);

  // On sign-in and whenever the connection comes back: pull server progress,
  // merge, push the merged result. Offline changes stay on the device until then.
  useEffect(() => {
    const uid = session?.user.id;
    if (!uid) return;
    // Signed-in learners can open any lesson.
    const p = loadProgress();
    if (!p.unlockAll) save({ ...p, unlockAll: true });
    const sync = () => {
      if (!navigator.onLine) return;
      pull(uid)
        .then(() => push(uid))
        .then(() => setStatus('ok'))
        .catch(() => setStatus('error'));
    };
    sync();
    supabase()
      ?.from('profiles')
      .select('is_admin')
      .eq('id', uid)
      .maybeSingle()
      .then(({ data }) => setIsAdmin(!!data?.is_admin));
    const onChange = () => {
      if (timer.current) clearTimeout(timer.current);
      if (!navigator.onLine) return;
      timer.current = setTimeout(() => push(uid).then(() => setStatus('ok')).catch(() => setStatus('error')), 1500);
    };
    window.addEventListener('awm-progress', onChange);
    window.addEventListener('online', sync);
    return () => {
      window.removeEventListener('awm-progress', onChange);
      window.removeEventListener('online', sync);
    };
  }, [session?.user.id]);

  if (!sb) return null;

  if (session) {
    return (
      <Panel
        id="account"
        icon={displayName(session.user.email).slice(0, 1).toUpperCase() || '👤'}
        tone="good"
        title={d.account}
        status={
          <>
            <bdi>{displayName(session.user.email)}</bdi>
            {isAdmin && <span className="badge">{d.adminBadge}</span>}
          </>
        }
      >
        {isAdmin && <AdminPanel locale={locale} />}
        {!online ? (
          <p className="panel-note">{d.syncOffline}</p>
        ) : (
          <>
            {status === 'ok' && <p className="panel-note good">✓ {d.syncOk}</p>}
            {status === 'error' && <p className="panel-note warn">{d.syncError}</p>}
          </>
        )}
        <div className="panel-actions">
          <button
            className="btn secondary"
            onClick={async () => {
              await sb.auth.signOut();
              // Open lessons belong to being signed in, not to the device.
              const p = loadProgress();
              if (p.unlockAll) save({ ...p, unlockAll: false });
            }}
          >
            {d.signOut}
          </button>
          <ChangePassword locale={locale} />
          <button
            className="linklike small"
            onClick={async () => {
              if (!confirm(d.deleteConfirm)) return;
              // Server function deletes the auth user; progress rows cascade.
              const { error } = await sb.rpc('delete_my_account');
              if (error) return alert(d.deleteFailed);
              await sb.auth.signOut();
              resetProgress();
            }}
          >
            {d.deleteAccount}
          </button>
        </div>
      </Panel>
    );
  }
  return (
    <Panel id="account" icon="👤" title={d.account} status={d.signIn}>
      {withPassword ? (
        <PasswordSignIn locale={locale} />
      ) : status === 'sent' ? (
        <p>{d.linkSent}</p>
      ) : (
        <form
          className="signin"
          onSubmit={async (e) => {
            e.preventDefault();
            const { error } = await sb.auth.signInWithOtp({
              email,
              options: { emailRedirectTo: `${window.location.origin}/${locale}/learn/` },
            });
            setStatus(error ? 'error' : 'sent');
          }}
        >
          <label>
            <span className="sr-only">{d.emailLabel}</span>
            <input type="email" required placeholder={d.emailLabel} value={email} onChange={(e) => setEmail(e.target.value)} dir="ltr" />
          </label>
          <button className="btn primary" type="submit">
            {d.sendLink}
          </button>
          {status === 'error' && <p className="small">{d.syncError}</p>}
        </form>
      )}
      <button className="linklike small" onClick={() => setWithPassword(!withPassword)}>
        {withPassword ? d.useEmailLink : d.usePassword}
      </button>
    </Panel>
  );
}
