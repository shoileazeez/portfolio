import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { readJson, jsonError, requireAdmin, escapeHtml } from '@/lib/api'
import { contactSchema, validationError } from '@/lib/validation'

export const dynamic = 'force-dynamic'

async function sendNotification(message: { id: number; name: string; email: string; subject: string | null; message: string }) {
  const apiKey = process.env.MAILJET_API_KEY
  const apiSecret = process.env.MAILJET_SECRET_KEY
  if (!apiKey || !apiSecret) return

  try {
    const Mailjet = require('node-mailjet')
    const mailjet = new Mailjet({ apiKey, apiSecret })
    await mailjet.post('send', { version: 'v3.1' }).request({
      Messages: [
        {
          From: { Email: process.env.MAILJET_FROM_EMAIL || 'portfolio@shoile.dev', Name: 'Portfolio contact form' },
          To: [{ Email: process.env.MAILJET_TO_EMAIL || 'shoileabdulazeez@gmail.com', Name: 'Shoile Abdulazeez' }],
          Subject: `Portfolio inquiry: ${message.subject || 'New message'}`,
          TextPart: `Name: ${message.name}\nEmail: ${message.email}\nSubject: ${message.subject || '—'}\n\n${message.message}\n\nContact #${message.id}`,
          HTMLPart: `<p><strong>${escapeHtml(message.name)}</strong> (${escapeHtml(message.email)})</p><p>${escapeHtml(message.message).replace(/\n/g, '<br/>')}</p>`,
        },
      ],
    })
  } catch (error) {
    console.error('[v0] contact email notification failed', error)
  }
}

export async function POST(request: NextRequest) {
  const body = await readJson(request)
  if (!body) return jsonError('Invalid request body', 400)

  // Honeypot field — filled in only by bots.
  if (typeof body.company === 'string' && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 201 })
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) return jsonError('Validation failed', 422, { issues: validationError(parsed.error).issues })

  const { name, email, subject, message } = parsed.data
  try {
    const { rows } = await pool.query(
      `INSERT INTO contacts (name, email, subject, message) VALUES ($1,$2,$3,$4)
       RETURNING id, name, email, subject, message, status, created_at`,
      [name, email, subject, message],
    )
    const contact = rows[0]
    await sendNotification(contact)
    return NextResponse.json({ ok: true, id: contact.id }, { status: 201 })
  } catch (error) {
    console.error('[v0] saving contact failed', error)
    return jsonError('Could not send message', 500)
  }
}

export async function GET(request: NextRequest) {
  const user = await requireAdmin(request)
  if (!user) return jsonError('Unauthorized', 401)

  try {
    const { rows } = await pool.query('SELECT * FROM contacts ORDER BY created_at DESC LIMIT 200')
    return NextResponse.json(rows)
  } catch (error) {
    console.error('[v0] fetching contacts failed', error)
    return jsonError('Could not load messages', 500)
  }
}
