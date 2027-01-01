import { NextRequest, NextResponse } from 'next/server'
import {
  ADMIN_COOKIE,
  ADMIN_COOKIE_OPTIONS,
  checkLoginRateLimit,
  clearLoginFailures,
  comparePassword,
  getAdminUser,
  recordLoginFailure,
  signToken,
} from '@/lib/auth'
import { readJson, jsonError } from '@/lib/api'

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (!checkLoginRateLimit(ip)) {
    return jsonError('Too many attempts. Try again in a few minutes.', 429)
  }

  const body = await readJson(request)
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body?.password === 'string' ? body.password : ''

  if (!email || !password) return jsonError('Email and password are required', 400)

  try {
    const user = await getAdminUser(email)
    const valid = user ? await comparePassword(password, user.password_hash) : false

    if (!user || !valid) {
      recordLoginFailure(ip)
      return jsonError('Invalid email or password', 401)
    }

    clearLoginFailures(ip)
    const token = await signToken({ userId: user.id, email: user.email })
    const response = NextResponse.json({ ok: true, email: user.email })
    response.cookies.set(ADMIN_COOKIE, token, ADMIN_COOKIE_OPTIONS)
    return response
  } catch (error) {
    console.error('[v0] login failed', error)
    return jsonError('Sign in is unavailable right now', 500)
  }
}
