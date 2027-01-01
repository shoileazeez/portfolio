import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'
import { Markdown } from '@/components/site/Markdown'
import { getCaseStudies, getCaseStudyBySlug, getPersonalInfo } from '@/lib/queries'
import { formatDate } from '@/lib/format'

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const study = await getCaseStudyBySlug(slug)
  if (!study) return { title: 'Case study not found' }

  const description = study.problem?.slice(0, 180) ?? study.title
  return {
    title: study.title,
    description,
    openGraph: {
      title: `${study.title} — Case study`,
      description,
      ...(study.cover_image ? { images: [{ url: study.cover_image }] } : {}),
    },
  }
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const [study, allStudies, info] = await Promise.all([getCaseStudyBySlug(slug), getCaseStudies(), getPersonalInfo()])
  if (!study) notFound()

  const index = allStudies.findIndex((item) => item.id === study.id)
  const nextStudy = allStudies.length > 1 ? allStudies[(index + 1) % allStudies.length] : null

  const sections = [
    { id: 'problem', number: '01', title: 'The problem', body: study.problem },
    { id: 'approach', number: '02', title: 'The approach', body: study.approach },
    { id: 'architecture', number: '03', title: 'Architecture', body: study.architecture },
    { id: 'tradeoffs', number: '04', title: 'Trade-offs', body: study.tradeoffs },
    { id: 'results', number: '05', title: 'Results', body: study.results },
  ].filter((section): section is { id: string; number: string; title: string; body: string } => Boolean(section.body))

  return (
    <>
      <SiteHeader avatar={info?.avatar} name={info?.name} />
      <main className="pb-24">
        <div className="shell pt-10 sm:pt-14">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All case studies
          </Link>
        </div>

        <header className="shell mt-8 border-b border-border pb-12">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            <span className="text-primary">Case study</span>
            {study.created_at ? (
              <>
                <span aria-hidden="true">/</span>
                <span>{formatDate(study.created_at)}</span>
              </>
            ) : null}
          </div>

          <h1 className="display mt-5 max-w-4xl text-[2.4rem] leading-[1.06] sm:text-5xl lg:text-6xl">{study.title}</h1>

          {study.problem ? (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">{study.problem}</p>
          ) : null}

          <ul className="mt-7 flex flex-wrap gap-1.5">
            {(study.tags ?? []).map((tag) => (
              <li key={tag} className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-foreground/80">
                {tag}
              </li>
            ))}
          </ul>
        </header>

        {study.cover_image ? (
          <div className="shell mt-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={study.cover_image}
              alt=""
              className="aspect-[16/8] w-full rounded-2xl border border-border object-cover"
            />
          </div>
        ) : null}

        <div className="shell mt-14 grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-20">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow">In this study</p>
            <nav aria-label="Sections" className="mt-4">
              <ol className="space-y-2.5 border-l border-border">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="-ml-px flex items-baseline gap-3 border-l border-transparent pl-4 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                    >
                      <span className="font-mono text-xs text-primary">{section.number}</span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {study.source_url ? (
              <a
                href={study.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground link-underline"
              >
                Original write-up
                <ArrowUpRight className="h-4 w-4 text-primary" />
              </a>
            ) : null}
          </aside>

          <div className="max-w-2xl">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 border-b border-border pb-12 pt-10 first:pt-0 last:border-b-0">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-primary">{section.number}</span>
                  <h2 className="text-2xl font-semibold tracking-[-0.02em]">{section.title}</h2>
                </div>
                <Markdown className="mt-5">{section.body}</Markdown>
              </section>
            ))}

            <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card p-7 sm:p-9">
              <p className="eyebrow">Next step</p>
              <h2 className="display mt-3 text-2xl sm:text-3xl">Working on something like this?</h2>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                Tell me where the bottleneck is and I&apos;ll tell you honestly whether an agent, a service or a
                spreadsheet is the right answer.
              </p>
              <Link
                href="/#contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {nextStudy ? (
              <Link
                href={`/work/${nextStudy.slug}`}
                className="group mt-8 flex items-center justify-between gap-6 rounded-2xl border border-border p-6 transition-colors hover:border-foreground/25"
              >
                <span>
                  <span className="eyebrow block">Next case study</span>
                  <span className="mt-2 block text-lg font-semibold tracking-[-0.015em] group-hover:text-primary">
                    {nextStudy.title}
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            ) : null}
          </div>
        </div>
      </main>
      <SiteFooter info={info} />
    </>
  )
}
