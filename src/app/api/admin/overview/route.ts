import { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { requireAdmin, jsonError } from '@/lib/api'
import { getAdminOverview } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const overview = await getAdminOverview()
  return NextResponse.json(overview)
}
