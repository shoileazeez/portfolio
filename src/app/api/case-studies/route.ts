import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { requireAdmin, readJson, jsonError } from '@/lib/api'
import { caseStudySchema, slugify, validationError } from '@/lib/validation'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const includeDrafts = request.nextUrl.searchParams.get('all') === '1'
  if (includeDrafts && !(await requireAdmin(request))) return jsonError('Unauthorized', 401)

  try {
    const { rows } = await pool.query(
      `SELECT * FROM case_studies ${includeDrafts ? '' : 'WHERE published = true'} ORDER BY created_at DESC, id DESC`,
    )
    return NextResponse.json(rows)
  } catch (error) {
    console.error('[v0] fetching case studies failed', error)
    return jsonError('Could not load case studies', 500)
  }
}

export async function POST(request: NextRequest) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const parsed = caseStudySchema.safeParse(await readJson(request))
  if (!parsed.success) return jsonError('Validation failed', 422, { issues: validationError(parsed.error).issues })

  const data = parsed.data
  const slug = data.slug ?? slugify(data.title)

  try {
    const { rows } = await pool.query(
      `INSERT INTO case_studies (slug, title, problem, approach, architecture, tradeoffs, results, tags, cover_image, source_url, published)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
       RETURNING *`,
      [
        slug,
        data.title,
        data.problem,
        data.approach,
        data.architecture,
        data.tradeoffs,
        data.results,
        data.tags,
        data.cover_image,
        data.source_url,
        data.published,
      ],
    )
    return NextResponse.json(rows[0], { status: 201 })
  } catch (error: unknown) {
    if ((error as { code?: string }).code === '23505') return jsonError('A case study with that slug already exists', 409)
    console.error('[v0] creating case study failed', error)
    return jsonError('Could not create case study', 500)
  }
}
