import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { requireAdmin, readJson, jsonError } from '@/lib/api'
import { comparePassword, hashPassword } from '@/lib/auth'

export const dynamic = 'force-dynamic'

const MIN_PASSWORD_LENGTH = 8

export async function POST(request: NextRequest) {
  const user = await requireAdmin(request)
  if (!user || typeof user.email !== 'string') return jsonError('Unauthorized', 401)

  const body = await readJson(request)
  const currentPassword = typeof body?.currentPassword === 'string' ? body.currentPassword : ''
  const newPassword = typeof body?.newPassword === 'string' ? body.newPassword : ''

  if (!currentPassword || !newPassword) return jsonError('Current and new password are required', 400)
  if (newPassword.length < MIN_PASSWORD_LENGTH) {
    return jsonError(`New password must be at least ${MIN_PASSWORD_LENGTH} characters`, 422)
  }
  if (newPassword === currentPassword) return jsonError('Choose a different password', 422)

  try {
    const { rows } = await pool.query('SELECT id, password_hash FROM admin_users WHERE email = $1', [
      user.email.toLowerCase(),
    ])
    if (!rows.length) return jsonError('Account not found', 404)

    // 422 rather than 401: the session is still valid, only the typed password was wrong,
    // and 401 is treated as "session expired" by the dashboard client.
    const valid = await comparePassword(currentPassword, rows[0].password_hash)
    if (!valid) return jsonError('Current password is incorrect', 422)

    const passwordHash = await hashPassword(newPassword)
    await pool.query('UPDATE admin_users SET password_hash = $1 WHERE id = $2', [passwordHash, rows[0].id])

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[v0] changing admin password failed', error)
    return jsonError('Could not change password', 500)
  }
}
