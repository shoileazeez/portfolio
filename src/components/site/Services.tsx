import { Clapperboard, Inbox, MonitorSmartphone, Workflow } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

const SYSTEMS = [
  {
    stage: 'Acquisition',
    icon: Clapperboard,
    title: 'Growth & marketing agent systems',
    summary:
      'Always-on agents that keep your offer in front of the right people: content repurposed for each channel, campaigns on schedule, and every lead captured, scored and routed.',
    deliverables: [
      'Content + posting agents that run to a calendar',
      'Lead capture from site, DMs and ads into one pipeline',
      'Weekly growth report: what worked, what to cut',
    ],
    engagement: '4 — 6 week build + monthly management',
  },
  {
    stage: 'Sales',
    icon: Inbox,
    title: 'Sales follow-up systems',
    summary:
      'Answer enquiries sooner, qualify them automatically and make follow-up consistent — so a lead never goes cold because it landed at 11pm.',
    deliverables: [
      'Instant reply + qualification flows for new enquiries',
      'CRM sync, reminders and no-show recovery',
      'Human handoff with the full conversation context',
    ],
    engagement: '2 — 3 week build',
  },
  {
    stage: 'Operations',
    icon: Workflow,
    title: 'Repetitive-task & back-office automation',
    summary:
      'Connect the manual work between your tools — invoices, onboarding, approvals, reporting, data entry — so tasks move forward without handoffs.',
    deliverables: [
      'Document, invoice and form-processing agents',
      'Tool-to-tool syncs and approval workflows',
      'Dashboards and alerts when something stalls',
    ],
    engagement: '2 — 4 week build',
  },
  {
    stage: 'Platform',
    icon: MonitorSmartphone,
    title: 'Platform engineering & blocker watch',
    summary:
      'The product underneath the automation: portals, APIs and the monitoring that flags platform blockers — rate limits, failed integrations, expired tokens — before your team feels them.',
    deliverables: [
      'Next.js apps, dashboards and customer portals',
      'Integrations, queues, retries and fallbacks',
      'Uptime alerts, logs and a runbook for outages',
    ],
    engagement: 'Project or monthly retainer',
  },
]

const SECTORS = ['Real estate', 'Ecommerce', 'Clinics & care', 'Agencies & services', 'Built around your workflow']

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 border-b border-border py-20 sm:py-28" aria-labelledby="services-title">
      <div className="shell">
        <SectionHeading
          label="Systems"
          title="Systems that bring in customers, close them and run the busywork."
          description="Most engagements start with one process that costs you hours every week. I ship the system that owns it — then stay on to watch it run."
        />

        <div className="mt-14 border-t border-border">
          {SYSTEMS.map((system, index) => (
            <article
              key={system.title}
              data-reveal
              style={{ '--reveal-delay': `${Math.min(index, 3) * 70}ms` } as React.CSSProperties}
              className="group grid gap-6 border-b border-border py-10 lg:grid-cols-[64px_1fr_1fr] lg:gap-12"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-card text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                <system.icon className="h-5 w-5" aria-hidden="true" />
              </span>

              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-primary">
                  <span className="h-1 w-1 rounded-full bg-primary" aria-hidden="true" />
                  {system.stage}
                </span>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-[1.75rem]">{system.title}</h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">{system.summary}</p>
              </div>

              <div className="lg:pl-4">
                <ul className="space-y-2.5 text-sm text-foreground/85">
                  {system.deliverables.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {system.engagement}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="eyebrow">Built for</span>
          <ul className="flex flex-wrap gap-1.5">
            {SECTORS.map((sector) => (
              <li
                key={sector}
                className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground"
              >
                {sector}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
