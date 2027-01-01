'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'
import { Field, LoadingState, apiRequest, inputClass, textareaClass } from './ui'

type Profile = {
  name: string
  title: string
  bio: string
  intro: string
  avatar: string | null
  github: string | null
  linkedin: string | null
  email: string | null
  booking_url: string | null
  resume_url: string | null
}

const EMPTY: Profile = {
  name: '',
  title: '',
  bio: '',
  intro: '',
  avatar: '',
  github: '',
  linkedin: '',
  email: '',
  booking_url: '',
  resume_url: '',
}

export function ProfilePanel() {
  const [form, setForm] = useState<Profile>(EMPTY)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let cancelled = false
    apiRequest<Profile>('/api/personal-info')
      .then((data) => {
        if (cancelled) return
        setForm({
          name: data.name ?? '',
          title: data.title ?? '',
          bio: data.bio ?? '',
          intro: data.intro ?? '',
          avatar: data.avatar ?? '',
          github: data.github ?? '',
          linkedin: data.linkedin ?? '',
          email: data.email ?? '',
          booking_url: data.booking_url ?? '',
          resume_url: data.resume_url ?? '',
        })
      })
      .catch((error: Error) => toast.error(error.message))
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  async function save(event: React.FormEvent) {
    event.preventDefault()
    setBusy(true)
    try {
      await apiRequest('/api/personal-info', { method: 'PUT', body: JSON.stringify(form) })
      toast.success('Profile updated')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not save profile')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      {loading ? (
        <LoadingState />
      ) : (
        <form onSubmit={save} className="mt-6 space-y-6 rounded-xl border border-border bg-card p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" htmlFor="pf-name">
              <input
                id="pf-name"
                required
                className={inputClass}
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
              />
            </Field>
            <Field label="Email" htmlFor="pf-email">
              <input
                id="pf-email"
                type="email"
                required
                className={inputClass}
                value={form.email ?? ''}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
              />
            </Field>
          </div>

          <Field label="Headline" htmlFor="pf-title" hint="Shown under your name and in metadata.">
            <input
              id="pf-title"
              required
              className={inputClass}
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
            />
          </Field>

          <Field label="Short bio" htmlFor="pf-bio" hint="One or two sentences used in the about section and meta description.">
            <textarea
              id="pf-bio"
              required
              rows={3}
              className={textareaClass}
              value={form.bio}
              onChange={(event) => setForm({ ...form, bio: event.target.value })}
            />
          </Field>

          <Field label="Intro" htmlFor="pf-intro" hint="Longer story shown in the about section. Blank lines split paragraphs.">
            <textarea
              id="pf-intro"
              required
              rows={6}
              className={textareaClass}
              value={form.intro}
              onChange={(event) => setForm({ ...form, intro: event.target.value })}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Avatar URL" htmlFor="pf-avatar">
              <input
                id="pf-avatar"
                className={inputClass}
                value={form.avatar ?? ''}
                onChange={(event) => setForm({ ...form, avatar: event.target.value })}
              />
            </Field>
            <Field label="GitHub URL" htmlFor="pf-github">
              <input
                id="pf-github"
                className={inputClass}
                value={form.github ?? ''}
                onChange={(event) => setForm({ ...form, github: event.target.value })}
              />
            </Field>
            <Field label="LinkedIn URL" htmlFor="pf-linkedin">
              <input
                id="pf-linkedin"
                className={inputClass}
                value={form.linkedin ?? ''}
                onChange={(event) => setForm({ ...form, linkedin: event.target.value })}
              />
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Booking URL" htmlFor="pf-booking" hint="Cal.com link used by the 'Book a call' buttons.">
              <input
                id="pf-booking"
                className={inputClass}
                value={form.booking_url ?? ''}
                onChange={(event) => setForm({ ...form, booking_url: event.target.value })}
                placeholder="https://cal.com/..."
              />
            </Field>
            <Field label="Resume / CV URL" htmlFor="pf-resume" hint="Notion, PDF or Google Doc link shown as 'View CV'.">
              <input
                id="pf-resume"
                className={inputClass}
                value={form.resume_url ?? ''}
                onChange={(event) => setForm({ ...form, resume_url: event.target.value })}
                placeholder="https://notion.so/..."
              />
            </Field>
          </div>

          <div className="flex items-center justify-end border-t border-border pt-5">
            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
              Save profile
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
