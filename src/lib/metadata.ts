import type { Metadata } from 'next'
import { getPersonalInfo, getSiteMeta } from '@/lib/queries'

const FALLBACK = {
  name: 'Shoile Abdulazeez',
  title: 'Full-Stack Software Engineer — AI Agents & Automation',
  description:
    'Full-stack software engineer building AI agents, workflow automation and production web platforms — available for freelance projects and full-time engineering roles.',
  avatar: null as string | null,
}

function siteUrl() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  if (host) return `https://${host.replace(/^https?:\/\//, '')}`
  return 'http://localhost:3000'
}

export async function generateSiteMetadata(): Promise<Metadata> {
  const [info, meta] = await Promise.all([getPersonalInfo(), getSiteMeta()])

  const name = info?.name ?? FALLBACK.name
  const title = meta?.site_name ?? `${name} — Full-Stack Engineer & AI Automation Developer`
  const description = meta?.description ?? info?.bio ?? FALLBACK.description
  const image = info?.avatar ?? FALLBACK.avatar

  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: title,
      template: `%s | ${name}`,
    },
    description,
    keywords: [
      'AI agents',
      'workflow automation',
      'freelance developer',
      'full-stack engineer',
      'Next.js developer',
      'n8n automation',
      'LLM integrations',
      name,
    ],
    authors: [{ name }],
    creator: name,
    openGraph: {
      type: 'website',
      title,
      description,
      siteName: name,
      ...(image ? { images: [{ url: image, width: 400, height: 400, alt: name }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(meta?.twitter_handle ? { creator: meta.twitter_handle } : {}),
      ...(image ? { images: [image] } : {}),
    },
    ...(image ? { icons: { icon: image, shortcut: image, apple: image } } : {}),
  }
}
