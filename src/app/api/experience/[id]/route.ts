import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { requireAdmin, readJson, jsonError } from '@/lib/api'
import { experienceSchema, validationError } from '@/lib/validation'

type Params = { params: Promise<{ id: string }> }

export async function PUT(request: NextRequest, { params }: Params) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const { id } = await params
  const parsed = experienceSchema.safeParse(await readJson(request))
  if (!parsed.success) return jsonError('Validation failed', 422, { issues: validationError(parsed.error).issues })

  const data = parsed.data
  try {
    const { rows } = await pool.query(
      `UPDATE experience SET title = $1, company = $2, period = $3, description = $4,
              achievements = $5, technologies = $6, company_url = $7, updated_at = CURRENT_TIMESTAMP
        WHERE id = $8 RETURNING *`,
      [data.title, data.company, data.period, data.description, data.achievements, data.technologies, data.company_url, id],
    )
    if (!rows.length) return jsonError('Experience entry not found', 404)
    return NextResponse.json(rows[0])
  } catch (error) {
    console.error('[v0] updating experience failed', error)
    return jsonError('Could not update experience', 500)
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const { id } = await params
  try {
    const { rowCount } = await pool.query('DELETE FROM experience WHERE id = $1', [id])
    if (!rowCount) return jsonError('Experience entry not found', 404)
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[v0] deleting experience failed', error)
    return jsonError('Could not delete experience', 500)
  }
}
