import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { requireAdmin, readJson, jsonError } from '@/lib/api'
import { contactStatusSchema } from '@/lib/validation'

type Params = { params: Promise<{ id: string }> }

export async function PATCH(request: NextRequest, { params }: Params) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const { id } = await params
  const parsed = contactStatusSchema.safeParse(await readJson(request))
  if (!parsed.success) return jsonError('Invalid status', 422)

  try {
    const { rows } = await pool.query(
      'UPDATE contacts SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [parsed.data.status, id],
    )
    if (!rows.length) return jsonError('Message not found', 404)
    return NextResponse.json(rows[0])
  } catch (error) {
    console.error('[v0] updating contact failed', error)
    return jsonError('Could not update message', 500)
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  const { id } = await params
  try {
    const { rowCount } = await pool.query('DELETE FROM contacts WHERE id = $1', [id])
    if (!rowCount) return jsonError('Message not found', 404)
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[v0] deleting contact failed', error)
    return jsonError('Could not delete message', 500)
  }
}
