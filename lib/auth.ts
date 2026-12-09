/**
 * Username accounts (e.g. the admin "king") have no real email. Supabase Auth
 * needs one, so a username maps to an internal address on a domain that never
 * receives mail. Learners keep signing in with their own email.
 */
export const USERNAME_DOMAIN = 'arabic-with-me.local';

/** "king" -> "king@arabic-with-me.local"; a real email is returned unchanged. */
export function loginEmail(input: string): string {
  const v = input.trim().toLowerCase();
  return v.includes('@') ? v : `${v}@${USERNAME_DOMAIN}`;
}

/** What to show for a signed-in user: the username for username accounts, else the email. */
export function displayName(email: string | undefined): string {
  if (!email) return '';
  const suffix = `@${USERNAME_DOMAIN}`;
  return email.endsWith(suffix) ? email.slice(0, -suffix.length) : email;
}

export const MIN_PASSWORD = 8;
