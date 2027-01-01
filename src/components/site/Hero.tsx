import Link from 'next/link'
import { ArrowDownRight, ArrowRight, ArrowUpRight, CalendarClock, FileText } from 'lucide-react'
import { CountUp } from './CountUp'
import { RunLog } from './RunLog'
import { bookingUrlFor } from '@/lib/site'
import type { AgentRun, PersonalInfo } from '@/lib/queries'

type Stat = { label: string; value: string }

export function Hero({
  info,
  runs,
  stats,
}: {
  info: PersonalInfo | null
  runs: AgentRun[]
  stats: Stat[]
}) {
  const bookingUrl = bookingUrlFor(info)
  const resumeUrl = info?.resume_url

  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-heading">
      <div
        className="dot-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_72%)]"
        aria-hidden="true"
      />
      <div className="shell relative grid gap-14 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.06fr_0.94fr] lg:items-end lg:gap-14 lg:pb-24 lg:pt-20">
        <div className="reveal">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-foreground">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              Freelance &amp; full-time roles
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              AI agents · automation · full-stack
            </span>
          </div>

          <h1
            id="hero-heading"
            className="display mt-8 text-[2.7rem] leading-[0.98] sm:text-[3.6rem] lg:text-[4.15rem]"
          >
            I build the AI <span className="text-primary">agents</span> and backends that run your operations.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            I&apos;m {info?.name?.split(' ')[0] ?? 'Shoile'} — a full-stack engineer. I map the workflow that eats your
            team&apos;s week, ship the agent or service that owns it, and leave behind a system you can run without me.
            I&apos;m available for freelance builds <span className="text-foreground">and full-time engineering roles</span>.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              <CalendarClock className="h-4 w-4" aria-hidden="true" />
              Book a discovery call
            </a>
            <Link
              href="/#work"
              className="press inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground hover:border-foreground/40"
            >
              Read the case studies
              <ArrowDownRight className="h-4 w-4" />
            </Link>
            {resumeUrl ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-semibold text-foreground link-underline"
              >
                <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                View CV
                <ArrowUpRight className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{stat.label}</dt>
                <dd className="mt-2 text-3xl font-semibold tracking-[-0.04em]">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <RunLog runs={runs} />
      </div>
    </section>
  )
}
