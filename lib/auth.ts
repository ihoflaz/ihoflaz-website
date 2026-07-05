import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
import { prisma } from './prisma';

export const SESSION_COOKIE = 'ihoflaz_admin';
const SESSION_DAYS = 7;

function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value) throw new Error('AUTH_SECRET tanımlı değil');
  return new TextEncoder().encode(value);
}

export async function verifyCredentials(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  return ok ? user : null;
}

export async function createSessionToken(userId: number, email: string) {
  return new SignJWT({ sub: String(userId), email })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(secret());
}

export async function getSession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return { userId: Number(payload.sub), email: String(payload.email) };
  } catch {
    return null;
  }
}

/** API route'larında admin oturumu zorunlu kılar; yoksa null döner. */
export async function requireAdmin() {
  return getSession();
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  // HTTPS yokken (örn. nginx kurulmadan IP:port ile test) COOKIE_SECURE=0 ver
  secure: process.env.NODE_ENV === 'production' && process.env.COOKIE_SECURE !== '0',
  path: '/',
  maxAge: SESSION_DAYS * 24 * 60 * 60
};
