import { CalendarClock, Github, Linkedin, Mail } from 'lucide-react'
import { ContactForm } from './ContactForm'
import { bookingUrlFor } from '@/lib/site'
import type { PersonalInfo } from '@/lib/queries'

export function ContactSection({ info }: { info: PersonalInfo | null }) {
  const email = info?.email ?? 'shoabdulazeez@gmail.com'
  const bookingUrl = bookingUrlFor(info)

  return (
    <section id="contact" className="scroll-mt-16 py-20 sm:py-28" aria-labelledby="contact-title">
      <div className="shell grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div data-reveal>
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            <span className="eyebrow text-foreground">Contact</span>
          </div>
          <h2 id="contact-title" className="display mt-5 text-[2rem] leading-[1.05] sm:text-[2.75rem]">
            Tell me what&apos;s slowing your team down.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            Send a few lines about the workflow, tool or product you want automated or rebuilt. I&apos;ll reply within
            one business day with honest next steps — even if that&apos;s pointing you somewhere cheaper than me.
          </p>

          <div className="mt-10 space-y-3 text-sm">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-3 font-medium text-foreground transition-colors hover:text-primary"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-primary">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              {email}
            </a>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-medium text-foreground transition-colors hover:text-primary"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-primary">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
              </span>
              Prefer to talk? Book a 15-minute call
            </a>
          </div>

          <div className="mt-6 flex items-center gap-3">
            {info?.github ? (
              <a
                href={info.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Github className="h-4 w-4" />
              </a>
            ) : null}
            {info?.linkedin ? (
              <a
                href={info.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            ) : null}
          </div>

          <dl className="mt-12 grid max-w-sm grid-cols-2 gap-6 border-t border-border pt-6">
            <div>
              <dt className="eyebrow">Availability</dt>
              <dd className="mt-2 text-sm font-medium">Taking projects this month</dd>
            </div>
            <div>
              <dt className="eyebrow">Reply time</dt>
              <dd className="mt-2 text-sm font-medium">Under 24 hours</dd>
            </div>
          </dl>
        </div>

        <div data-reveal style={{ '--reveal-delay': '90ms' } as React.CSSProperties} className="panel p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
