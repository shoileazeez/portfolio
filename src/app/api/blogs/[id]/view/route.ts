import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { isNumericId, jsonError } from '@/lib/api'

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  try {
    const lookup = await pool.query(isNumericId(id) ? 'SELECT id FROM blogs WHERE id = $1' : 'SELECT id FROM blogs WHERE slug = $1', [id])
    if (!lookup.rows.length) return jsonError('Post not found', 404)

    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || null
    const userAgent = request.headers.get('user-agent')

    await pool.query('INSERT INTO blog_views (blog_id, ip_address, user_agent) VALUES ($1, $2, $3)', [
      lookup.rows[0].id,
      ip,
      userAgent?.slice(0, 500) ?? null,
    ])

    const { rows } = await pool.query('SELECT COUNT(*)::int AS views FROM blog_views WHERE blog_id = $1', [lookup.rows[0].id])
    return NextResponse.json({ views: rows[0].views })
  } catch (error) {
    console.error('[v0] recording view failed', error)
    return jsonError('Could not record view', 500)
  }
}
