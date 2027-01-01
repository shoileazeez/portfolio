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

export function ProcessSection() {
  return (
    <section id="process" className="border-b border-border py-20 sm:py-24" aria-labelledby="process-title">
      <div className="shell">
        <SectionHeading
          label="How we work together"
          title="A short path from messy workflow to shipped system."
        />

        <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => (
            <li key={item.step} className="border-t border-border pt-5">
              <span className="font-mono text-sm text-primary">{item.step}</span>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.015em]">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
