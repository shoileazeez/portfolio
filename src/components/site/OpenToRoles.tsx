import { ArrowUpRight, Briefcase, CalendarClock, FileText, Mail } from 'lucide-react'
import { bookingUrlFor } from '@/lib/site'
import type { PersonalInfo } from '@/lib/queries'

export function OpenToRoles({ info }: { info: PersonalInfo | null }) {
  const bookingUrl = bookingUrlFor(info)
  const resumeUrl = info?.resume_url
  const email = info?.email ?? 'shoabdulazeez@gmail.com'

  return (
    <section aria-labelledby="roles-title" className="border-b border-border py-16 sm:py-20">
      <div className="shell">
        <div data-reveal className="panel lift grid gap-8 p-8 hover:border-primary/40 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-primary">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              Open to roles
            </span>
            <h2 id="roles-title" className="display mt-4 text-2xl sm:text-[2.1rem] sm:leading-[1.08]">
              Also open to full-time software engineering roles.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              The same systems thinking I bring to client work is what I want to bring to a product team. If you&apos;re
              hiring for full-stack, backend or AI engineering — remote or hybrid — I&apos;d like to hear about the role
              and the problem your team is solving.
            </p>
          </div>

          <div data-reveal
            style={{ '--reveal-delay': '90ms' } as React.CSSProperties}
            className="flex flex-col gap-3 sm:flex-row lg:w-72 lg:flex-col lg:justify-self-end">
            {resumeUrl ? (
              <>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  View CV
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/40"
                >
                  <CalendarClock className="h-4 w-4 text-primary" aria-hidden="true" />
                  Book a 15-min call
                </a>
              </>
            ) : (
              <>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  <CalendarClock className="h-4 w-4" aria-hidden="true" />
                  Book a 15-min call
                </a>
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent('Full-time software engineering role')}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/40"
                >
                  <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                  Email me for the CV
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
