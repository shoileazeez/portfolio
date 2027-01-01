import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ExternalLink, FileCode2, Github, Package } from 'lucide-react'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'
import { Markdown } from '@/components/site/Markdown'
import { getPersonalInfo, getProjectBySlug, getProjects } from '@/lib/queries'

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  if (!project) return { title: 'Project not found' }

  const image = project.cover_image || project.image
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      ...(image ? { images: [{ url: image }] } : {}),
    },
  }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const [project, projects, info] = await Promise.all([getProjectBySlug(slug), getProjects(), getPersonalInfo()])
  if (!project) notFound()

  const cover = project.cover_image || project.image
  const others = projects.filter((item) => item.slug !== project.slug).slice(0, 3)

  const sections = [
    { title: 'Overview', body: project.overview },
    { title: 'The challenge', body: project.challenge },
    { title: 'The solution', body: project.solution },
    { title: 'Impact', body: project.impact },
  ].filter((section): section is { title: string; body: string } => Boolean(section.body))

  const links = [
    { href: project.live_demo, label: 'Live demo', icon: ExternalLink, primary: true },
    { href: project.github, label: 'Source code', icon: Github, primary: false },
    { href: project.pypi_url, label: 'PyPI package', icon: Package, primary: false },
    { href: project.api_docs_url, label: 'API docs', icon: FileCode2, primary: false },
  ].filter((link): link is { href: string; label: string; icon: typeof ExternalLink; primary: boolean } => Boolean(link.href))

  return (
    <>
      <SiteHeader avatar={info?.avatar} name={info?.name} />
      <main className="pb-24">
        <div className="shell pt-10 sm:pt-14">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All projects
          </Link>
        </div>

        <header className="shell mt-8 border-b border-border pb-12">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            <span className="text-primary">Project</span>
            <span aria-hidden="true">/</span>
            <span>{project.year}</span>
            {project.platform ? (
              <>
                <span aria-hidden="true">/</span>
                <span>{project.platform}</span>
              </>
            ) : null}
          </div>

          <h1 className="display mt-5 max-w-4xl text-[2.4rem] leading-[1.06] sm:text-5xl lg:text-6xl">{project.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">{project.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  link.primary
                    ? 'inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90'
                    : 'inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/30'
                }
              >
                <link.icon className="h-4 w-4" aria-hidden="true" />
                {link.label}
              </a>
            ))}
          </div>

          <ul className="mt-7 flex flex-wrap gap-1.5">
            {(project.tags ?? []).map((tag) => (
              <li key={tag} className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-foreground/80">
                {tag}
              </li>
            ))}
          </ul>
        </header>

        {cover ? (
          <div className="shell mt-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cover} alt="" className="aspect-[16/8] w-full rounded-2xl border border-border object-cover" />
          </div>
        ) : null}

        <div className="shell mt-14 max-w-2xl">
          {sections.map((section) => (
            <section key={section.title} className="border-b border-border pb-10 pt-10 first:pt-0 last:border-b-0">
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">{section.title}</h2>
              <Markdown className="mt-4">{section.body}</Markdown>
            </section>
          ))}

          <div className="mt-12 rounded-2xl border border-border bg-card p-7 sm:p-9">
            <p className="eyebrow">Build something similar</p>
            <h2 className="display mt-3 text-2xl sm:text-3xl">Need this level of craft on your product?</h2>
            <Link
              href="/#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Tell me about it
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {others.length > 0 ? (
          <section className="shell mt-20 border-t border-border pt-12">
            <p className="eyebrow">More projects</p>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
              {others.map((item) => (
                <li key={item.id} className="bg-card">
                  <Link href={`/projects/${item.slug}`} className="group flex h-full flex-col p-6">
                    <span className="font-mono text-xs text-muted-foreground">{item.year}</span>
                    <span className="mt-2 text-base font-semibold tracking-[-0.015em] group-hover:text-primary">
                      {item.title}
                    </span>
                    <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{item.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
      <SiteFooter info={info} />
    </>
  )
}
