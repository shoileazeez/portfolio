import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import type { CaseStudy } from '@/lib/queries'

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.slice(0, 5).map((tag) => (
        <li key={tag} className="rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground">
          {tag}
        </li>
      ))}
    </ul>
  )
}

export function WorkSection({ caseStudies }: { caseStudies: CaseStudy[] }) {
  if (caseStudies.length === 0) return null
  const [featured, ...rest] = caseStudies

  return (
    <section id="work" className="scroll-mt-16 border-b border-border py-20 sm:py-24" aria-labelledby="work-title">
      <div className="shell">
        <SectionHeading
          label="Selected work"
          title="Systems I've designed, shipped and measured."
          description="Long-form write-ups of real builds: the constraint, the architecture I chose, what I traded away and what changed after launch."
        />

        <article className="group panel mt-14 grid overflow-hidden transition-colors hover:border-foreground/25 lg:grid-cols-[1.08fr_0.92fr]">
          <Link href={`/work/${featured.slug}`} className="relative block overflow-hidden" tabIndex={-1} aria-hidden="true">
            {featured.cover_image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={featured.cover_image}
                alt=""
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] lg:h-full lg:min-h-[340px]"
              />
            ) : (
              <div className="flex h-56 w-full items-end bg-console p-7 lg:h-full lg:min-h-[340px]">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-console-muted">
                  {featured.tags?.[0] ?? 'Case study'}
                </span>
              </div>
            )}
          </Link>

          <div className="flex flex-col justify-between p-7 sm:p-9">
            <div>
              <div className="flex items-center gap-3">
                <span className="eyebrow text-primary">Featured case study</span>
              </div>
              <h3 className="display mt-4 text-2xl sm:text-[2rem] sm:leading-[1.15]">
                <Link href={`/work/${featured.slug}`} className="transition-colors group-hover:text-primary">
                  {featured.title}
                </Link>
              </h3>
              {featured.problem ? (
                <p className="mt-4 line-clamp-4 text-[15px] leading-relaxed text-muted-foreground">{featured.problem}</p>
              ) : null}
              <div className="mt-6">
                <Tags tags={featured.tags ?? []} />
              </div>
            </div>

            <Link
              href={`/work/${featured.slug}`}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground"
            >
              Read the case study
              <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </article>

        {rest.length > 0 ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map((study) => (
              <article key={study.id} className="group panel flex flex-col overflow-hidden transition-colors hover:border-foreground/25">
                <Link href={`/work/${study.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
                  {study.cover_image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={study.cover_image}
                      alt=""
                      className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex aspect-[16/9] w-full items-end bg-console p-6">
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-console-muted">
                        {study.tags?.[0] ?? 'Case study'}
                      </span>
                    </div>
                  )}
                </Link>
                <div className="flex flex-1 flex-col p-7">
                  <Tags tags={study.tags ?? []} />
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                    <Link href={`/work/${study.slug}`} className="transition-colors group-hover:text-primary">
                      {study.title}
                    </Link>
                  </h3>
                  {study.problem ? (
                    <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">{study.problem}</p>
                  ) : null}
                  <Link
                    href={`/work/${study.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground"
                  >
                    Read the case study
                    <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
