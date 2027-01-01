import { NextRequest, NextResponse } from 'next/server'
import { withAuth } from '@/lib/middleware'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const user = await withAuth(request)
    if (!user) return NextResponse.json({ ok: false }, { status: 401 })
    return NextResponse.json({ ok: true, email: user.email })
  } catch {
    return NextResponse.json({ ok: false }, { status: 401 })
  }
}
