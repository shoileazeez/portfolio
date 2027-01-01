import pool from './db'

export type PersonalInfo = {
  id: number
  name: string
  title: string
  bio: string
  intro: string
  avatar: string | null
  github: string | null
  linkedin: string | null
  email: string | null
  booking_url: string | null
  resume_url: string | null
}

export type Project = {
  id: number
  title: string
  slug: string
  description: string
  year: string
  tags: string[]
  link: string | null
  live_demo: string | null
  github: string | null
  image: string | null
  cover_image: string | null
  overview: string | null
  challenge: string | null
  solution: string | null
  impact: string | null
  platform: string | null
  pypi_url: string | null
  api_docs_url: string | null
  created_at?: string
}

export type CaseStudy = {
  id: number
  slug: string
  title: string
  problem: string | null
  approach: string | null
  architecture: string | null
  tradeoffs: string | null
  results: string | null
  tags: string[]
  cover_image: string | null
  published: boolean
  project_id: number | null
  source_url: string | null
  created_at?: string
}

export type Post = {
  id: number
  title: string
  slug: string
  description: string
  excerpt: string | null
  date: string
  year: string | null
  cover_image: string | null
  tags: string[] | null
  read_time: string | null
  external_url?: string | null
  content?: string
  views?: number
}

export type Experience = {
  id: number
  title: string
  company: string
  period: string
  description: string | null
  achievements: string[] | null
  technologies: string[] | null
  company_url?: string | null
}

export type SkillGroup = {
  id: number
  category: string
  skills: string[]
}

export type AgentRun = {
  id: number
  ran_at: string
  status: string
  summary: string | null
  pr_links: string[] | null
  jira_links: string[] | null
}

export type ContactMessage = {
  id: number
  name: string
  email: string
  subject: string | null
  message: string
  status: string
  created_at: string
}

export type SiteMeta = {
  site_name: string
  description: string
  twitter_handle: string | null
  og_title_template: string | null
  og_description_template: string | null
}

async function safeQuery<T>(label: string, run: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await run()
  } catch (error) {
    console.error(`[v0] query failed: ${label}`, error)
    return fallback
  }
}

export function getPersonalInfo() {
  return safeQuery<PersonalInfo | null>(
    'personal_info',
    async () => {
      const { rows } = await pool.query('SELECT * FROM personal_info ORDER BY id ASC LIMIT 1')
      return rows[0] ?? null
    },
    null,
  )
}

export function getSiteMeta() {
  return safeQuery<SiteMeta | null>(
    'site_meta',
    async () => {
      const { rows } = await pool.query('SELECT * FROM site_meta ORDER BY id DESC LIMIT 1')
      return rows[0] ?? null
    },
    null,
  )
}

export function getAgentRuns(limit = 6) {
  return safeQuery<AgentRun[]>(
    'agent_runs',
    async () => {
      const { rows } = await pool.query(
        'SELECT id, ran_at, status, summary, pr_links, jira_links FROM agent_runs ORDER BY ran_at DESC LIMIT $1',
        [limit],
      )
      return rows
    },
    [],
  )
}

export function getProjects() {
  return safeQuery<Project[]>(
    'projects',
    async () => {
      const { rows } = await pool.query(
        `SELECT id, title, slug, description, year, tags, link, live_demo, github, image, cover_image,
                overview, challenge, solution, impact, platform, pypi_url, api_docs_url, created_at
           FROM projects
          ORDER BY year DESC, created_at DESC
          LIMIT 60`,
      )
      return rows
    },
    [],
  )
}

export function getProjectBySlug(slug: string) {
  return safeQuery<Project | null>(
    'project_by_slug',
    async () => {
      const { rows } = await pool.query('SELECT * FROM projects WHERE slug = $1 LIMIT 1', [slug])
      return rows[0] ?? null
    },
    null,
  )
}

export function getCaseStudies(options: { publishedOnly?: boolean } = {}) {
  const { publishedOnly = true } = options
  return safeQuery<CaseStudy[]>(
    'case_studies',
    async () => {
      const { rows } = await pool.query(
        `SELECT id, slug, title, problem, approach, architecture, tradeoffs, results, tags,
                cover_image, published, project_id, source_url, created_at
           FROM case_studies
          ${publishedOnly ? 'WHERE published = true' : ''}
          ORDER BY created_at DESC, id DESC`,
      )
      return rows
    },
    [],
  )
}

export function getCaseStudyBySlug(slug: string, options: { publishedOnly?: boolean } = {}) {
  const { publishedOnly = true } = options
  return safeQuery<CaseStudy | null>(
    'case_study_by_slug',
    async () => {
      const { rows } = await pool.query(
        `SELECT * FROM case_studies WHERE slug = $1 ${publishedOnly ? 'AND published = true' : ''} LIMIT 1`,
        [slug],
      )
      return rows[0] ?? null
    },
    null,
  )
}

export function getPosts(limit = 30) {
  return safeQuery<Post[]>(
    'posts',
    async () => {
      const { rows } = await pool.query(
        `SELECT b.id, b.title, b.slug, b.description, b.excerpt, b.date::text AS date, b.year,
                b.cover_image, b.tags, b.read_time, b.external_url,
                COALESCE((SELECT COUNT(*)::int FROM blog_views v WHERE v.blog_id = b.id), 0) AS views
           FROM blogs b
          ORDER BY b.date DESC
          LIMIT $1`,
        [limit],
      )
      return rows
    },
    [],
  )
}

export function getPostBySlug(slug: string) {
  return safeQuery<Post | null>(
    'post_by_slug',
    async () => {
      const { rows } = await pool.query(
        `SELECT b.*, b.date::text AS date,
                COALESCE((SELECT COUNT(*)::int FROM blog_views v WHERE v.blog_id = b.id), 0) AS views
           FROM blogs b
          WHERE b.slug = $1
          LIMIT 1`,
        [slug],
      )
      return rows[0] ?? null
    },
    null,
  )
}

export function getExperience() {
  return safeQuery<Experience[]>(
    'experience',
    async () => {
      const { rows } = await pool.query(
        `SELECT id, title, company, period, description, achievements, technologies, company_url, sort_order
           FROM experience
          ORDER BY sort_order ASC NULLS LAST, id DESC`,
      )
      return rows
    },
    [],
  )
}

export function getSkills() {
  return safeQuery<SkillGroup[]>(
    'skills',
    async () => {
      const { rows } = await pool.query('SELECT id, category, skills FROM skills ORDER BY id ASC')
      return rows
    },
    [],
  )
}

export function getContacts() {
  return safeQuery<ContactMessage[]>(
    'contacts',
    async () => {
      const { rows } = await pool.query(
        'SELECT id, name, email, subject, message, status, created_at FROM contacts ORDER BY created_at DESC LIMIT 200',
      )
      return rows
    },
    [],
  )
}

export async function recordPostView(postId: number, meta: { ip?: string | null; userAgent?: string | null }) {
  try {
    await pool.query(
      'INSERT INTO blog_views (blog_id, ip_address, user_agent) VALUES ($1, $2, $3)',
      [postId, meta.ip ?? null, meta.userAgent?.slice(0, 500) ?? null],
    )
  } catch (error) {
    console.error('[v0] could not record view', error)
  }
}

export function getAdminOverview() {
  return safeQuery(
    'admin_overview',
    async () => {
      const [counts, contacts, runs] = await Promise.all([
        pool.query(`
          SELECT
            (SELECT COUNT(*)::int FROM case_studies) AS case_studies,
            (SELECT COUNT(*)::int FROM case_studies WHERE published) AS case_studies_published,
            (SELECT COUNT(*)::int FROM projects) AS projects,
            (SELECT COUNT(*)::int FROM blogs) AS posts,
            (SELECT COUNT(*)::int FROM contacts) AS contacts,
            (SELECT COUNT(*)::int FROM contacts WHERE status = 'new') AS contacts_new,
            (SELECT COUNT(*)::int FROM blog_views) AS views,
            (SELECT COUNT(*)::int FROM agent_runs) AS agent_runs
        `),
        pool.query('SELECT id, name, email, subject, message, status, created_at FROM contacts ORDER BY created_at DESC LIMIT 5'),
        pool.query('SELECT id, ran_at, status, summary, pr_links, jira_links FROM agent_runs ORDER BY ran_at DESC LIMIT 5'),
      ])
      return { counts: counts.rows[0], contacts: contacts.rows, runs: runs.rows }
    },
    {
      counts: {
        case_studies: 0,
        case_studies_published: 0,
        projects: 0,
        posts: 0,
        contacts: 0,
        contacts_new: 0,
        views: 0,
        agent_runs: 0,
      },
      contacts: [] as ContactMessage[],
      runs: [] as AgentRun[],
    },
  )
}
