#!/usr/bin/env tsx

import { config } from 'dotenv'
import bcrypt from 'bcryptjs'

config({ path: '.env.local' })
config({ path: '.env.development.local' })

const MIN_PASSWORD_LENGTH = 8

async function main() {
  const [emailArg, passwordArg] = process.argv.slice(2)

  if (!emailArg || !passwordArg) {
    console.error('Usage: npm run create-admin <email> <password>')
    console.error('If the email already exists, its password is updated instead.')
    process.exit(1)
  }

  if (passwordArg.length < MIN_PASSWORD_LENGTH) {
    console.error(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`)
    process.exit(1)
  }

  const email = emailArg.trim().toLowerCase()
  const { default: pool } = await import('../src/lib/db')

  try {
    const passwordHash = await bcrypt.hash(passwordArg, 10)
    const existing = await pool.query('SELECT id FROM admin_users WHERE email = $1', [email])

    if (existing.rows.length > 0) {
      await pool.query('UPDATE admin_users SET password_hash = $1 WHERE id = $2', [passwordHash, existing.rows[0].id])
      console.log(`Password updated for existing admin: ${email}`)
    } else {
      await pool.query('INSERT INTO admin_users (email, password_hash) VALUES ($1, $2)', [email, passwordHash])
      console.log(`Admin user created: ${email}`)
    }
  } finally {
    await pool.end()
  }
}

main().catch((error) => {
  console.error('Could not create or update the admin user:', error)
  process.exit(1)
})
