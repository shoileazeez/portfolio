import { Bot, Boxes, LineChart } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

const SERVICES = [
  {
    icon: Bot,
    title: 'AI agents & automation',
    summary:
      'Agents that read your inbox, triage tickets, draft replies and keep your tools in sync — triggered by schedules or webhooks.',
    deliverables: [
      'Tool-calling agents with human approval steps',
      'Workflow orchestration: queues, cron, retries',
      'Audit logs and failure alerts you can trust',
    ],
    engagement: '2 — 4 week build',
  },
  {
    icon: Boxes,
    title: 'Product & platform engineering',
    summary:
      'The full stack an automation lives in: typed APIs, Postgres schemas, auth, dashboards and deploys your team can own.',
    deliverables: [
      'Next.js, TypeScript and PostgreSQL',
      'Auth, billing, integrations and admin tooling',
      'Caching, observability and CI you can hand over',
    ],
    engagement: 'Project or monthly retainer',
  },
  {
    icon: LineChart,
    title: 'Data & ML in production',
    summary:
      'Models that actually ship: risk scoring, classification and retrieval over your own documents, behind a clean API.',
    deliverables: [
      'Scikit-Learn, FastAPI, embeddings & vector search',
      'Evaluation, drift checks and explainability',
      'Dashboards that surface what the model decided',
    ],
    engagement: 'Discovery sprint or ongoing',
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 border-b border-border py-20 sm:py-28" aria-labelledby="services-title">
      <div className="shell">
        <SectionHeading
          label="Capabilities"
          title="Three ways I plug into your team."
          description="Most engagements start with one workflow that is costing you hours every week. This is how I get from that problem to something running in production."
        />

        <div className="mt-14 border-t border-border">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="group grid gap-6 border-b border-border py-9 lg:grid-cols-[64px_1fr_1fr] lg:gap-12"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-card text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="h-5 w-5" aria-hidden="true" />
              </span>

              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] sm:text-[1.75rem]">{service.title}</h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">{service.summary}</p>
              </div>

              <div className="lg:pl-4">
                <ul className="space-y-2.5 text-sm text-foreground/85">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {service.engagement}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
