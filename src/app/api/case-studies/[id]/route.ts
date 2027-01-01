import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { requireAdmin, readJson, jsonError, isNumericId } from '@/lib/api'
import { caseStudySchema, slugify, validationError } from '@/lib/validation'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ id: string }> }

export async function GET(request: NextRequest, { params }: Params) {
  const { id } = await params
  const includeDrafts = request.nextUrl.searchParams.get('all') === '1'
  if (includeDrafts && !(await requireAdmin(request))) return jsonError('Unauthorized', 401)

  try {
    const { rows } = await pool.query(
      isNumericId(id) ? 'SELECT * FROM case_studies WHERE id = $1 LIMIT 1' : 'SELECT * FROM case_studies WHERE slug = $1 LIMIT 1',
      [id],
    )
    if (!rows.length) return jsonError('Case study not found', 404)
    if (!rows[0].published && !includeDrafts) return jsonError('Case study not found', 404)
    return NextResponse.json(rows[0])
  } catch (error) {
    console.error('[v0] fetching case study failed', error)
    return jsonError('Could not load case study', 500)
  }
}

export async function PUT(request: NextRequest, { params }: Params) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const { id } = await params
  const parsed = caseStudySchema.safeParse(await readJson(request))
  if (!parsed.success) return jsonError('Validation failed', 422, { issues: validationError(parsed.error).issues })

  const data = parsed.data
  const slug = data.slug ?? slugify(data.title)
  try {
    const { rows } = await pool.query(
      `UPDATE case_studies SET
         slug = $1, title = $2, problem = $3, approach = $4, architecture = $5, tradeoffs = $6,
         results = $7, tags = $8, cover_image = $9, source_url = $10, published = $11,
         updated_at = CURRENT_TIMESTAMP
       WHERE id = $12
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
        id,
      ],
    )
    if (!rows.length) return jsonError('Case study not found', 404)
    return NextResponse.json(rows[0])
  } catch (error: unknown) {
    if ((error as { code?: string }).code === '23505') return jsonError('A case study with that slug already exists', 409)
    console.error('[v0] updating case study failed', error)
    return jsonError('Could not update case study', 500)
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const { id } = await params
  try {
    const { rowCount } = await pool.query('DELETE FROM case_studies WHERE id = $1', [id])
    if (!rowCount) return jsonError('Case study not found', 404)
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[v0] deleting case study failed', error)
    return jsonError('Could not delete case study', 500)
  }
}
