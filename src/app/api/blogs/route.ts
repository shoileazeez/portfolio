import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { requireAdmin, readJson, jsonError } from '@/lib/api'
import { postSchema, slugify, validationError } from '@/lib/validation'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const { rows } = await pool.query(
      `SELECT b.id, b.title, b.description, b.excerpt, b.date::text AS date, b.year, b.slug,
              b.cover_image, b.tags, b.read_time,
              COALESCE((SELECT COUNT(*)::int FROM blog_views v WHERE v.blog_id = b.id), 0) AS views
         FROM blogs b
        ORDER BY b.date DESC
        LIMIT 50`,
    )
    return NextResponse.json(rows)
  } catch (error) {
    console.error('[v0] fetching posts failed', error)
    return jsonError('Could not load posts', 500)
  }
}

export async function POST(request: NextRequest) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const parsed = postSchema.safeParse(await readJson(request))
  if (!parsed.success) return jsonError('Validation failed', 422, { issues: validationError(parsed.error).issues })

  const data = parsed.data
  const slug = data.slug ?? slugify(data.title)
  const year = data.date.slice(0, 4)

  try {
    const { rows } = await pool.query(
      `INSERT INTO blogs (title, description, excerpt, date, year, slug, link, cover_image, tags, read_time, content, external_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       RETURNING *`,
      [
        data.title,
        data.description,
        data.excerpt,
        data.date,
        year,
        slug,
        data.external_url || `/writing/${slug}`,
        data.cover_image,
        data.tags,
        data.read_time,
        data.content,
        data.external_url,
      ],
    )
    return NextResponse.json(rows[0], { status: 201 })
  } catch (error: unknown) {
    if ((error as { code?: string }).code === '23505') return jsonError('A post with that slug already exists', 409)
    console.error('[v0] creating post failed', error)
    return jsonError('Could not create post', 500)
  }
}
