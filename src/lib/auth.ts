import { SignJWT, jwtVerify } from 'jose'
import bcrypt from 'bcryptjs'
import pool from '@/lib/db'

export const ADMIN_COOKIE = 'admin-token'
export const ADMIN_SESSION_SECONDS = 60 * 60 * 12

// The preview renders inside a cross-site iframe, so the cookie has to be usable there.
export const ADMIN_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: true,
  sameSite: 'none' as const,
  path: '/',
  maxAge: ADMIN_SESSION_SECONDS,
}

function getSecret() {
  const secret = process.env.NEXTAUTH_SECRET
  if (!secret || secret.length < 16) {
    throw new Error('NEXTAUTH_SECRET is not configured')
  }
  return new TextEncoder().encode(secret)
}

export async function signToken(payload: Record<string, unknown>) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${ADMIN_SESSION_SECONDS}s`)
    .sign(getSecret())
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, getSecret())
    return payload
  } catch {
    return null
  }
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10)
}

export async function comparePassword(password: string, hash: string) {
  return bcrypt.compare(password, hash)
}

export async function getAdminUser(email: string) {
  const client = await pool.connect()
  try {
    const result = await client.query('SELECT * FROM admin_users WHERE email = $1', [email])
    return result.rows[0] || null
  } finally {
    client.release()
  }
}

const attempts = new Map<string, { count: number; resetAt: number }>()

export function checkLoginRateLimit(key: string) {
  const now = Date.now()
  const entry = attempts.get(key)
  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 0, resetAt: now + 10 * 60 * 1000 })
    return true
  }
  return entry.count < 8
}

export function recordLoginFailure(key: string) {
  const now = Date.now()
  const entry = attempts.get(key)
  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + 10 * 60 * 1000 })
    return
  }
  entry.count += 1
}

export function clearLoginFailures(key: string) {
  attempts.delete(key)
}
