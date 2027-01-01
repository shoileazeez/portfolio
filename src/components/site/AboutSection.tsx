import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import type { Experience, PersonalInfo, SkillGroup } from '@/lib/queries'

export function AboutSection({
  info,
  experience,
  skills,
}: {
  info: PersonalInfo | null
  experience: Experience[]
  skills: SkillGroup[]
}) {
  return (
    <section id="about" className="scroll-mt-16 border-b border-border py-20 sm:py-28" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeading label="About" title="Engineer first, operator at heart." />

        <div data-reveal className="mt-14 grid gap-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-5">
              {info?.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={info.avatar}
                  alt={`Portrait of ${info.name}`}
                  className="h-20 w-20 rounded-2xl border border-border object-cover"
                />
              ) : (
                <span className="grid h-20 w-20 place-items-center rounded-2xl bg-primary font-mono text-xl font-semibold text-primary-foreground">
                  SA
                </span>
              )}
              <div>
                <p className="text-lg font-semibold tracking-[-0.02em]">{info?.name ?? 'Shoile Abdulazeez'}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {info?.title ?? 'Full-Stack Engineer & AI Automation Developer'}
                </p>
                {info?.resume_url ? (
                  <a
                    href={info.resume_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary link-underline"
                  >
                    View CV
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>

            {(info?.intro || info?.bio) && (
              <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                {(info.intro || info.bio)
                  .split(/\n+/)
                  .filter(Boolean)
                  .slice(0, 3)
                  .map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
              </div>
            )}

            {skills.length > 0 ? (
              <div className="mt-12 space-y-7 border-t border-border pt-8">
                {skills.map((group) => (
                  <div key={group.id}>
                    <p className="eyebrow">{group.category}</p>
                    <ul className="mt-3.5 flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-foreground/80"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          {experience.length > 0 ? (
            <div>
              <p className="eyebrow">Experience</p>
              <ol className="mt-8 space-y-12 border-l border-border pl-8">
                {experience.map((role) => (
                  <li key={role.id} className="relative">
                    <span
                      className="absolute -left-[38px] top-[7px] h-3 w-3 rounded-full border-2 border-background bg-primary"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{role.period}</p>
                    <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.025em]">{role.title}</h3>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {role.company_url ? (
                        <a
                          href={role.company_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 transition-colors hover:text-primary/80"
                        >
                          {role.company}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        role.company
                      )}
                    </p>
                    {role.description ? (
                      <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{role.description}</p>
                    ) : null}
                    {role.achievements && role.achievements.length > 0 ? (
                      <ul className="mt-4 space-y-2.5 text-sm text-foreground/85">
                        {role.achievements.slice(0, 4).map((item) => (
                          <li key={item} className="flex gap-3">
                            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {role.technologies && role.technologies.length > 0 ? (
                      <p className="mt-4 font-mono text-xs text-muted-foreground">{role.technologies.join(' · ')}</p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
