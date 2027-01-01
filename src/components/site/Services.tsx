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
    <section id="services" className="border-b border-border py-20 sm:py-24" aria-labelledby="services-title">
      <div className="shell">
        <SectionHeading
          label="What I do"
          title="Three ways I plug into your team."
          description="Most engagements start with one workflow that is costing you hours every week. Everything below is how I get from that problem to something running in production."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {SERVICES.map((service) => (
            <article key={service.title} className="flex flex-col bg-card p-7 sm:p-8">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-background text-primary">
                <service.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em]">{service.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{service.summary}</p>

              <ul className="mt-6 space-y-2.5 text-sm text-foreground/85">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-8 border-t border-border pt-4 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {service.engagement}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
