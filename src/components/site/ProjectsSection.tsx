import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import type { Project } from '@/lib/queries'

export function ProjectsSection({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null

  return (
    <section id="projects" className="scroll-mt-16 border-b border-border py-20 sm:py-24" aria-labelledby="projects-title">
      <div className="shell">
        <SectionHeading
          label="Projects"
          title="Shipped builds, tools and experiments."
          description="Smaller builds, open-source packages and production services — each with the stack, the links and the reasoning behind it."
        />

        <ul className="mt-12 border-t border-border">
          {projects.map((project) => (
            <li key={project.id} className="border-b border-border">
              <Link
                href={`/projects/${project.slug}`}
                className="group grid grid-cols-[56px_1fr_auto] items-start gap-4 py-6 transition-colors sm:grid-cols-[88px_1fr_auto] sm:gap-6"
              >
                <span className="pt-1 font-mono text-xs text-muted-foreground">{project.year}</span>

                <span className="block">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-lg font-semibold tracking-[-0.015em] transition-colors group-hover:text-primary sm:text-xl">
                      {project.title}
                    </span>
                    {project.platform ? (
                      <span className="rounded-full bg-secondary px-2 py-0.5 font-mono text-xs text-secondary-foreground">
                        {project.platform}
                      </span>
                    ) : null}
                  </span>

                  <span className="mt-2 block max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                    {project.description}
                  </span>

                  <span className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
                    {(project.tags ?? []).slice(0, 6).map((tag, index) => (
                      <span key={tag} className="after:ml-3 after:text-border after:content-['/'] last:after:content-['']">
                        {tag}
                      </span>
                    ))}
                  </span>
                </span>

                <ArrowUpRight
                  className="mt-1 h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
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
