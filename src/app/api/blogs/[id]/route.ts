import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { requireAdmin, readJson, jsonError, isNumericId } from '@/lib/api'
import { postSchema, validationError } from '@/lib/validation'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ id: string }> }

export async function GET(_request: NextRequest, { params }: Params) {
  const { id } = await params
  try {
    const { rows } = await pool.query(
      isNumericId(id)
        ? 'SELECT b.*, b.date::text AS date FROM blogs b WHERE b.id = $1 LIMIT 1'
        : 'SELECT b.*, b.date::text AS date FROM blogs b WHERE b.slug = $1 LIMIT 1',
      [id],
    )
    if (!rows.length) return jsonError('Post not found', 404)
    return NextResponse.json(rows[0])
  } catch (error) {
    console.error('[v0] fetching post failed', error)
    return jsonError('Could not load post', 500)
  }
}

export async function PUT(request: NextRequest, { params }: Params) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const { id } = await params
  const parsed = postSchema.safeParse(await readJson(request))
  if (!parsed.success) return jsonError('Validation failed', 422, { issues: validationError(parsed.error).issues })

  const data = parsed.data
  try {
    const { rows } = await pool.query(
      `UPDATE blogs SET
         title = $1, description = $2, excerpt = $3, date = $4, year = $5, slug = $6, link = $7,
         cover_image = $8, tags = $9, read_time = $10, content = $11, external_url = $12,
         updated_at = CURRENT_TIMESTAMP
       WHERE id = $13
       RETURNING *`,
      [
        data.title,
        data.description,
        data.excerpt,
        data.date,
        data.date.slice(0, 4),
        data.slug,
        data.external_url || `/writing/${data.slug}`,
        data.cover_image,
        data.tags,
        data.read_time,
        data.content,
        data.external_url,
        id,
      ],
    )
    if (!rows.length) return jsonError('Post not found', 404)
    return NextResponse.json(rows[0])
  } catch (error: unknown) {
    if ((error as { code?: string }).code === '23505') return jsonError('A post with that slug already exists', 409)
    console.error('[v0] updating post failed', error)
    return jsonError('Could not update post', 500)
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const { id } = await params
  try {
    const { rowCount } = await pool.query('DELETE FROM blogs WHERE id = $1', [id])
    if (!rowCount) return jsonError('Post not found', 404)
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[v0] deleting post failed', error)
    return jsonError('Could not delete post', 500)
  }
}
