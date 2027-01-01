import { Pool } from 'pg'

// Some environments inject the value already prefixed with its own key
// ("DATABASE_URL=postgres://..."), which makes pg resolve the host as "DATABASE_URL".
function normalizeConnectionString(raw: string | undefined) {
  if (!raw) return undefined
  const trimmed = raw.trim().replace(/^['"]|['"]$/g, '')
  const prefixed = trimmed.match(/^[A-Z0-9_]+=(.+)$/)
  return prefixed ? prefixed[1].replace(/^['"]|['"]$/g, '') : trimmed
}

function isLocal(connectionString?: string) {
  return !!connectionString && /(localhost|127\.0\.0\.1)/.test(connectionString)
}

const connectionString = normalizeConnectionString(process.env.DATABASE_URL)

const globalForPool = globalThis as unknown as { __portfolioPool?: Pool }

export const pool =
  globalForPool.__portfolioPool ??
  new Pool({
    connectionString,
    ssl: connectionString && !isLocal(connectionString) ? { rejectUnauthorized: false } : undefined,
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  })

if (process.env.NODE_ENV !== 'production') {
  globalForPool.__portfolioPool = pool
}

export default pool
