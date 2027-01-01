import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { requireAdmin, readJson, jsonError } from '@/lib/api'
import { experienceSchema, validationError } from '@/lib/validation'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const { rows } = await pool.query(
      'SELECT id, title, company, period, description, achievements, technologies, company_url FROM experience ORDER BY id DESC',
    )
    return NextResponse.json(rows)
  } catch (error) {
    console.error('[v0] fetching experience failed', error)
    return jsonError('Could not load experience', 500)
  }
}

export async function POST(request: NextRequest) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const parsed = experienceSchema.safeParse(await readJson(request))
  if (!parsed.success) return jsonError('Validation failed', 422, { issues: validationError(parsed.error).issues })

  const data = parsed.data
  try {
    const { rows } = await pool.query(
      `INSERT INTO experience (title, company, period, description, achievements, technologies, company_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [data.title, data.company, data.period, data.description, data.achievements, data.technologies, data.company_url],
    )
    return NextResponse.json(rows[0], { status: 201 })
  } catch (error) {
    console.error('[v0] creating experience failed', error)
    return jsonError('Could not create experience', 500)
  }
}
