import { z } from 'zod'

const optionalText = (max = 20_000) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((value) => (value ? value : null))

const slug = z
  .string()
  .trim()
  .min(2)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and dashes')

const tagList = z
  .union([z.array(z.string()), z.string()])
  .optional()
  .transform((value) => {
    const list = Array.isArray(value) ? value : (value ?? '').split(',')
    return list
      .map((tag) => tag.trim())
      .filter(Boolean)
      .slice(0, 16)
  })

export const caseStudySchema = z.object({
  title: z.string().trim().min(2).max(180),
  slug: slug.optional(),
  problem: optionalText(),
  approach: optionalText(),
  architecture: optionalText(),
  tradeoffs: optionalText(),
  results: optionalText(),
  tags: tagList,
  cover_image: optionalText(800),
  source_url: optionalText(800),
  published: z.boolean().optional().default(true),
})

export const projectSchema = z.object({
  title: z.string().trim().min(2).max(180),
  slug: slug.optional(),
  description: z.string().trim().min(2).max(2000),
  year: z.string().trim().min(2).max(20),
  tags: tagList,
  image: optionalText(800),
  cover_image: optionalText(800),
  live_demo: optionalText(800),
  github: optionalText(800),
  overview: optionalText(),
  challenge: optionalText(),
  solution: optionalText(),
  impact: optionalText(),
  platform: optionalText(120),
  pypi_url: optionalText(800),
  api_docs_url: optionalText(800),
})

export const postSchema = z.object({
  title: z.string().trim().min(2).max(180),
  slug: slug.optional(),
  description: z.string().trim().min(2).max(2000),
  excerpt: optionalText(600),
  date: z.string().trim().min(4).max(40),
  read_time: optionalText(60),
  tags: tagList,
  cover_image: optionalText(800),
  external_url: optionalText(800),
  content: z.string().trim().min(3),
})

export const experienceSchema = z.object({
  title: z.string().trim().min(2).max(180),
  company: z.string().trim().min(2).max(180),
  period: z.string().trim().min(2).max(80),
  description: optionalText(4000),
  achievements: z.union([z.array(z.string()), z.string()]).optional().transform(toLines),
  technologies: tagList,
  company_url: optionalText(800),
})

export const personalInfoSchema = z.object({
  name: z.string().trim().min(2).max(120),
  title: z.string().trim().min(2).max(180),
  bio: z.string().trim().min(10).max(4000),
  intro: z.string().trim().min(10).max(6000),
  avatar: optionalText(800),
  github: optionalText(800),
  linkedin: optionalText(800),
  email: z.string().trim().email(),
  booking_url: optionalText(800),
  resume_url: optionalText(800),
})

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  subject: optionalText(200),
  message: z.string().trim().min(10).max(5000),
})

export const contactStatusSchema = z.object({
  status: z.enum(['new', 'read', 'replied', 'archived']),
})

function toLines(value: string[] | string | undefined) {
  const list = Array.isArray(value) ? value : (value ?? '').split('\n')
  return list
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 20)
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

export function validationError(error: z.ZodError) {
  return { error: 'Validation failed', issues: error.flatten().fieldErrors }
}
