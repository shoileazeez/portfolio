import { SectionHeading } from './SectionHeading'

const STEPS = [
  {
    step: '01',
    title: 'Scope the workflow',
    body: 'A short call to find the one process that costs you the most hours. We agree on the trigger, the tools involved and what "done" looks like before anything gets built.',
  },
  {
    step: '02',
    title: 'Blueprint & estimate',
    body: 'You get a one-page plan: the architecture, the failure points, what I would automate first, a fixed price and the timeline. No obligation to continue after this.',
  },
  {
    step: '03',
    title: 'Build in the open',
    body: 'Weekly demos against real data. Every integration is written so your team can read it, with tests, logs and alerts included rather than bolted on later.',
  },
  {
    step: '04',
    title: 'Hand over & watch it run',
    body: 'A runbook, a walkthrough recording and a monitoring dashboard. After launch I stay on for a month of tuning, and a retainer if you want me to keep it healthy.',
  },
]

const PRICING = [
  {
    tag: 'One time',
    title: 'Implementation',
    body: 'A defined fee to plan, build, connect, launch and hand over the system.',
    items: ['Discovery and solution design', 'Development and integrations', 'Testing, deployment and onboarding'],
  },
  {
    tag: 'Recurring',
    title: 'Management',
    body: 'A monthly fee for the level of care and improvement your system needs.',
    items: ['Monitoring and maintenance', 'Optimisation and reporting', 'Agreed support and improvements'],
  },
  {
    tag: 'Pass through',
    title: 'Infrastructure & usage',
    body: 'Third-party and operating costs are itemised separately so usage stays transparent.',
    items: ['Hosting, database and APIs', 'AI model and messaging usage', 'Other agreed external services'],
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="border-b border-border py-20 sm:py-28" aria-labelledby="process-title">
      <div className="shell">
        <SectionHeading label="How we work together" title="A short path from messy workflow to shipped system." />

        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item, index) => (
            <li
              key={item.step}
              data-reveal
              style={{ '--reveal-delay': `${Math.min(index, 3) * 80}ms` } as React.CSSProperties}
              className="border-t border-border pt-6"
            >
              <span className="font-mono text-sm tracking-[0.1em] text-primary">{item.step}</span>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em]">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-20 border-t border-border pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">How it is priced</span>
              <h3 className="display mt-3 text-2xl sm:text-3xl">Pay for the whole system, not the hours.</h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Every proposal separates the one-time build, the monthly management and the estimated third-party usage, so
              there are no surprise invoices and no blanket promise of unlimited AI usage.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PRICING.map((tier, index) => (
              <article
                key={tier.title}
                data-reveal
                style={{ '--reveal-delay': `${Math.min(index, 2) * 90}ms` } as React.CSSProperties}
                className="panel lift flex flex-col p-7"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{tier.tag}</span>
                <h4 className="mt-3 text-xl font-semibold tracking-[-0.025em]">{tier.title}</h4>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{tier.body}</p>
                <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-sm text-foreground/85">
                  {tier.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
