import { NextRequest, NextResponse } from 'next/server'
import { withAuth } from '@/lib/middleware'

export function jsonError(message: string, status = 400, extra?: Record<string, unknown>) {
  return NextResponse.json({ error: message, ...extra }, { status })
}

export async function requireAdmin(request: NextRequest) {
  try {
    return await withAuth(request)
  } catch (error) {
    console.error('[v0] auth check failed', error)
    return null
  }
}

export async function readJson(request: NextRequest) {
  try {
    return await request.json()
  } catch {
    return null
  }
}

export function isNumericId(value: string) {
  return /^\d+$/.test(value)
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
