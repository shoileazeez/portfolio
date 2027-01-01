import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import type { Project } from '@/lib/queries'

export function ProjectsSection({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null

  return (
    <section id="projects" className="scroll-mt-16 border-b border-border py-20 sm:py-28" aria-labelledby="projects-title">
      <div className="shell">
        <SectionHeading
          label="Projects"
          title="Shipped builds, tools and experiments."
          description="Smaller builds, open-source packages and production services — each with the stack, the links and the reasoning behind it."
        />

        <ul className="mt-14 border-t border-border">
          {projects.map((project, index) => (
            <li
              key={project.id}
              data-reveal
              style={{ '--reveal-delay': `${Math.min(index, 4) * 60}ms` } as React.CSSProperties}
              className="border-b border-border"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group grid grid-cols-[52px_1fr_auto] items-start gap-4 py-7 transition-colors sm:grid-cols-[92px_1fr_auto] sm:gap-8"
              >
                <span className="pt-1.5 font-mono text-xs tracking-[0.1em] text-muted-foreground transition-colors group-hover:text-primary">
                  {project.year}
                </span>

                <span className="block">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="text-xl font-semibold tracking-[-0.025em] transition-colors group-hover:text-primary sm:text-2xl">
                      {project.title}
                    </span>
                    {project.platform ? (
                      <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                        {project.platform}
                      </span>
                    ) : null}
                  </span>

                  <span className="mt-2.5 block max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                    {project.description}
                  </span>

                  <span className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                    {(project.tags ?? []).slice(0, 6).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </span>
                </span>

                <ArrowUpRight
                  className="mt-1.5 h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
