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
    <section id="about" className="scroll-mt-16 border-b border-border py-20 sm:py-24" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeading
          label="About"
          title="Engineer first, operator at heart."
          description={info?.bio?.trim() || undefined}
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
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
                <p className="mt-1 text-sm text-muted-foreground">{info?.title ?? 'Full-Stack Engineer & AI Automation Developer'}</p>
              </div>
            </div>

            {(info?.intro || info?.bio) && (
              <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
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
              <div className="mt-10 space-y-7">
                {skills.map((group) => (
                  <div key={group.id}>
                    <p className="eyebrow">{group.category}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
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
              <ol className="mt-6 space-y-10 border-l border-border pl-7">
                {experience.map((role) => (
                  <li key={role.id} className="relative">
                    <span
                      className="absolute -left-[35px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{role.period}</p>
                    <h3 className="mt-2 text-lg font-semibold tracking-[-0.015em]">{role.title}</h3>
                    <p className="mt-0.5 text-sm font-medium text-primary">{role.company}</p>
                    {role.description ? (
                      <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{role.description}</p>
                    ) : null}
                    {role.achievements && role.achievements.length > 0 ? (
                      <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                        {role.achievements.slice(0, 4).map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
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
