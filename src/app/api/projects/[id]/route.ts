import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { requireAdmin, readJson, jsonError, isNumericId } from '@/lib/api'
import { projectSchema, slugify, validationError } from '@/lib/validation'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ id: string }> }

export async function GET(_request: NextRequest, { params }: Params) {
  const { id } = await params
  try {
    const { rows } = await pool.query(
      isNumericId(id) ? 'SELECT * FROM projects WHERE id = $1 LIMIT 1' : 'SELECT * FROM projects WHERE slug = $1 LIMIT 1',
      [id],
    )
    if (!rows.length) return jsonError('Project not found', 404)
    return NextResponse.json(rows[0])
  } catch (error) {
    console.error('[v0] fetching project failed', error)
    return jsonError('Could not load project', 500)
  }
}

export async function PUT(request: NextRequest, { params }: Params) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const { id } = await params
  const parsed = projectSchema.safeParse(await readJson(request))
  if (!parsed.success) return jsonError('Validation failed', 422, { issues: validationError(parsed.error).issues })

  const data = parsed.data
  const slug = data.slug ?? slugify(data.title)
  try {
    const { rows } = await pool.query(
      `UPDATE projects SET
         title = $1, description = $2, year = $3, tags = $4, slug = $5, link = $6, live_demo = $7,
         github = $8, image = $9, demo_link = $10, cover_image = $11, overview = $12, challenge = $13,
         solution = $14, impact = $15, platform = $16, pypi_url = $17, api_docs_url = $18,
         updated_at = CURRENT_TIMESTAMP
       WHERE id = $19
       RETURNING *`,
      [
        data.title,
        data.description,
        data.year,
        data.tags,
        slug,
        `/projects/${slug}`,
        data.live_demo,
        data.github,
        data.image,
        data.live_demo,
        data.cover_image,
        data.overview,
        data.challenge,
        data.solution,
        data.impact,
        data.platform,
        data.pypi_url,
        data.api_docs_url,
        id,
      ],
    )
    if (!rows.length) return jsonError('Project not found', 404)
    return NextResponse.json(rows[0])
  } catch (error: unknown) {
    if ((error as { code?: string }).code === '23505') return jsonError('A project with that slug already exists', 409)
    console.error('[v0] updating project failed', error)
    return jsonError('Could not update project', 500)
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const { id } = await params
  try {
    const { rowCount } = await pool.query('DELETE FROM projects WHERE id = $1', [id])
    if (!rowCount) return jsonError('Project not found', 404)
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[v0] deleting project failed', error)
    return jsonError('Could not delete project', 500)
  }
}
