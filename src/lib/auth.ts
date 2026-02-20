import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';
const COOKIE_NAME = 'cyclecare_admin';

export function createAdminToken(payload: { id: string; email: string }) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '8h' });
}

export function verifyAdminToken(token: string) {
  return jwt.verify(token, JWT_SECRET) as { id: string; email: string };
}

export function setAdminCookie(token: string) {
  cookies().set(COOKIE_NAME, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/' });
}

export function clearAdminCookie() {
  cookies().delete(COOKIE_NAME);
}

export function getAdminCookie() {
  return cookies().get(COOKIE_NAME)?.value;
}
