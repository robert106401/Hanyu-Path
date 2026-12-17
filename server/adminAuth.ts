/**
 * adminAuth.ts lets the admin dashboard's endpoints check who is asking. The dashboard signs in
 * with Google through Firebase Auth and sends the Firebase ID token; this checks the token's
 * signature against Google's published keys and that its verified email is on the ADMIN_EMAILS
 * list set in the Pages project's settings. No list means nobody gets in.
 */

/** FIREBASE_PROJECT is the Firebase project the app signs in with (src/account/config.ts). */
const FIREBASE_PROJECT = 'hanyu-path';
const ISSUER = `https://securetoken.google.com/${FIREBASE_PROJECT}`;
const KEYS_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';

/** Admin is who an admin request comes from. */
export type Admin = { email: string };

/** AdminEnv is the setting the check reads: comma-separated emails allowed into the dashboard. */
export type AdminEnv = { ADMIN_EMAILS?: string };

type Jwk = JsonWebKey & { kid: string };
type Claims = { aud?: string; iss?: string; exp?: number; iat?: number; sub?: string; email?: string; email_verified?: boolean };

let keys: { at: number; byId: Map<string, Jwk> } | null = null;
/** KEYS_TTL_MS is how long Google's keys are reused before being fetched again; Google rotates them every few hours. */
const KEYS_TTL_MS = 60 * 60 * 1000;

async function googleKey(kid: string): Promise<Jwk | null> {
  if (!keys || Date.now() - keys.at > KEYS_TTL_MS || !keys.byId.has(kid)) {
    const res = await fetch(KEYS_URL);
    if (!res.ok) return null;
    const { keys: list } = (await res.json()) as { keys: Jwk[] };
    keys = { at: Date.now(), byId: new Map(list.map((k) => [k.kid, k])) };
  }
  return keys.byId.get(kid) ?? null;
}

const base64UrlBytes = (part: string): Uint8Array<ArrayBuffer> => {
  const padded = part.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(part.length / 4) * 4, '=');
  return Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
};

function decodePart<T>(part: string): T | null {
  try {
    return JSON.parse(new TextDecoder().decode(base64UrlBytes(part))) as T;
  } catch {
    return null;
  }
}

/** verifiedEmail checks a Firebase ID token and returns its verified email, or null when it is not valid. */
async function verifiedEmail(token: string): Promise<string | null> {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [head, body, signature] = parts;
  const header = decodePart<{ alg?: string; kid?: string }>(head);
  const claims = decodePart<Claims>(body);
  if (header?.alg !== 'RS256' || !header.kid || !claims) return null;
  const now = Date.now() / 1000;
  if (claims.aud !== FIREBASE_PROJECT || claims.iss !== ISSUER || !claims.sub) return null;
  if (!claims.exp || claims.exp < now || !claims.iat || claims.iat > now + 60) return null;
  if (!claims.email || claims.email_verified !== true) return null;
  const jwk = await googleKey(header.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const signed = new TextEncoder().encode(`${head}.${body}`);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, base64UrlBytes(signature), signed);
  return ok ? claims.email.toLowerCase() : null;
}

/**
 * adminOf returns the admin making a request, or null when the request has no valid token or the
 * token's email is not on ADMIN_EMAILS.
 */
export async function adminOf(request: Request, env: AdminEnv): Promise<Admin | null> {
  const allowed = (env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  if (allowed.length === 0) return null;
  const token = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) return null;
  const email = await verifiedEmail(token);
  return email && allowed.includes(email) ? { email } : null;
}
