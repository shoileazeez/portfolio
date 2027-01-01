'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'

const FIELDS = [
  { name: 'name', label: 'Your name', type: 'text', placeholder: 'Ada Nwosu', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'ada@company.com', autoComplete: 'email' },
  { name: 'subject', label: 'What is this about?', type: 'text', placeholder: 'Automating invoice approvals', autoComplete: 'off' },
] as const

type Status = 'idle' | 'submitting' | 'success' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>

    setStatus('submitting')
    setError(null)

    try {
      const response = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}))
        const firstIssue = payload?.issues ? Object.values(payload.issues).flat()[0] : null
        throw new Error(typeof firstIssue === 'string' ? firstIssue : payload?.error || 'Something went wrong.')
      }

      form.reset()
      setStatus('success')
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Something went wrong.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex min-h-[320px] flex-col items-start justify-center" role="status" aria-live="polite">
        <CheckCircle2 className="h-8 w-8 text-success" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em]">Message received.</h3>
        <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
          Thanks for the detail — I read every note myself and reply within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm font-semibold text-primary underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate={false} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {FIELDS.slice(0, 2).map((field) => (
          <div key={field.name} className="space-y-2">
            <label htmlFor={field.name} className="block text-sm font-medium">
              {field.label}
            </label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              required
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary"
            />
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <label htmlFor="subject" className="block text-sm font-medium">
          What is this about?
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder={FIELDS[2].placeholder}
          className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="block text-sm font-medium">
          The workflow or project
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Right now our team manually copies leads from email into the CRM, then follows up by hand. We get about 200 a week..."
          className="w-full resize-y rounded-xl border border-input bg-background px-3.5 py-3 text-sm leading-relaxed outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary"
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {error ? (
        <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="max-w-[15rem] text-xs leading-relaxed text-muted-foreground">
          No newsletters, no sales sequences. Your message lands in my inbox only.
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending
            </>
          ) : (
            <>
              Send message
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
