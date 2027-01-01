import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { requireAdmin, readJson, jsonError } from '@/lib/api'
import { projectSchema, slugify, validationError } from '@/lib/validation'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const { rows } = await pool.query(`
      SELECT id, title, description, year, tags, slug, link, live_demo, github, image, demo_link, cover_image,
             overview, challenge, solution, impact, platform, pypi_url, api_docs_url
        FROM projects
       ORDER BY year DESC, created_at DESC
       LIMIT 50
    `)
    return NextResponse.json(rows)
  } catch (error) {
    console.error('[v0] fetching projects failed', error)
    return jsonError('Could not load projects', 500)
  }
}

export async function POST(request: NextRequest) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const body = await readJson(request)
  const parsed = projectSchema.safeParse(body)
  if (!parsed.success) return jsonError('Validation failed', 422, { issues: validationError(parsed.error).issues })

  const data = parsed.data
  const slug = data.slug ?? slugify(data.title)

  try {
    const { rows } = await pool.query(
      `INSERT INTO projects (
         title, description, year, tags, slug, link, live_demo, github, image, demo_link, cover_image,
         overview, challenge, solution, impact, platform, pypi_url, api_docs_url
       )
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)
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
      ],
    )
    return NextResponse.json(rows[0], { status: 201 })
  } catch (error: unknown) {
    if ((error as { code?: string }).code === '23505') return jsonError('A project with that slug already exists', 409)
    console.error('[v0] creating project failed', error)
    return jsonError('Could not create project', 500)
  }
}
