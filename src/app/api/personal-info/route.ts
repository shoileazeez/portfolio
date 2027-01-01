import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { requireAdmin, readJson, jsonError } from '@/lib/api'
import { personalInfoSchema, validationError } from '@/lib/validation'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const { rows } = await pool.query('SELECT * FROM personal_info ORDER BY id ASC LIMIT 1')
    if (!rows.length) return jsonError('Profile not found', 404)
    return NextResponse.json(rows[0])
  } catch (error) {
    console.error('[v0] fetching profile failed', error)
    return jsonError('Could not load profile', 500)
  }
}

export async function PUT(request: NextRequest) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const parsed = personalInfoSchema.safeParse(await readJson(request))
  if (!parsed.success) return jsonError('Validation failed', 422, { issues: validationError(parsed.error).issues })

  const data = parsed.data
  try {
    const existing = await pool.query('SELECT id FROM personal_info ORDER BY id ASC LIMIT 1')
    if (!existing.rows.length) {
      const inserted = await pool.query(
        `INSERT INTO personal_info (name, title, bio, intro, avatar, github, linkedin, email, booking_url, resume_url)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
        [
          data.name,
          data.title,
          data.bio,
          data.intro,
          data.avatar,
          data.github,
          data.linkedin,
          data.email,
          data.booking_url,
          data.resume_url,
        ],
      )
      return NextResponse.json(inserted.rows[0])
    }

    const { rows } = await pool.query(
      `UPDATE personal_info SET name = $1, title = $2, bio = $3, intro = $4, avatar = $5,
              github = $6, linkedin = $7, email = $8, booking_url = $9, resume_url = $10,
              updated_at = CURRENT_TIMESTAMP
        WHERE id = $11 RETURNING *`,
      [
        data.name,
        data.title,
        data.bio,
        data.intro,
        data.avatar,
        data.github,
        data.linkedin,
        data.email,
        data.booking_url,
        data.resume_url,
        existing.rows[0].id,
      ],
    )
    return NextResponse.json(rows[0])
  } catch (error) {
    console.error('[v0] updating profile failed', error)
    return jsonError('Could not update profile', 500)
  }
}
