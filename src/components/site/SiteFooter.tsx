import Link from 'next/link'
import { ArrowUpRight, CalendarClock, FileText, Github, Linkedin, Mail } from 'lucide-react'
import { bookingUrlFor } from '@/lib/site'
import type { PersonalInfo } from '@/lib/queries'

export function SiteFooter({ info }: { info: PersonalInfo | null }) {
  const name = info?.name ?? 'Shoile Abdulazeez'
  const email = info?.email ?? 'shoabdulazeez@gmail.com'
  const year = new Date().getFullYear()
  const surname = (name.split(' ').pop() ?? 'Abdulazeez').toUpperCase()
  const bookingUrl = bookingUrlFor(info)
  const resumeUrl = info?.resume_url

  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div className="shell pt-20 sm:pt-24">
        <div data-reveal className="grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
          <div>
            <p className="eyebrow">Have a workflow to automate — or a team to join?</p>
            <a
              href={`mailto:${email}`}
              className="display mt-5 block text-[2.4rem] leading-[1.02] transition-colors hover:text-primary sm:text-6xl lg:text-[4.25rem]"
            >
              Let&apos;s build the system.
            </a>
            <a
              href={`mailto:${email}`}
              className="mt-6 inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.14em] text-primary transition-colors hover:text-primary/80"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {email}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:justify-items-start">
            <div>
              <p className="eyebrow">Sitemap</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { href: '/#work', label: 'Case studies' },
                  { href: '/#projects', label: 'Projects' },
                  { href: '/#writing', label: 'Writing' },
                  { href: '/#about', label: 'About' },
                  { href: '/#contact', label: 'Contact' },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-muted-foreground transition-colors hover:text-foreground">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow">Elsewhere</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {info?.github ? (
                  <li>
                    <a
                      href={info.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                    </a>
                  </li>
                ) : null}
                {info?.linkedin ? (
                  <li>
                    <a
                      href={info.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                    </a>
                  </li>
                ) : null}
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" /> Email
                  </a>
                </li>
                <li>
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <CalendarClock className="h-4 w-4" aria-hidden="true" /> Book a call
                  </a>
                </li>
                {resumeUrl ? (
                  <li>
                    <a
                      href={resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" /> View CV
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>

            <div>
              <p className="eyebrow">Status</p>
              <ul className="mt-4 space-y-2.5 whitespace-nowrap text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-success" aria-hidden="true" />
                  Open for projects
                </li>
                <li>Reply in 24 hours</li>
                <li>Remote · async</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {name}
          </p>
          <p>Next.js · PostgreSQL · operated from one control room</p>
        </div>
      </div>

      <div aria-hidden="true" className="mt-6 overflow-hidden">
        <p className="pointer-events-none -mb-[2.6vw] select-none whitespace-nowrap text-center text-[13.2vw] font-semibold leading-[0.82] tracking-[-0.055em] text-foreground/[0.06]">
          {surname}
        </p>
      </div>
    </footer>
  )
}
