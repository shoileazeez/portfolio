'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Pencil, Plus } from 'lucide-react'
import {
  DeleteButton,
  EditorDialog,
  EmptyState,
  Field,
  LoadingState,
  PanelHeader,
  apiRequest,
  inputClass,
  textareaClass,
} from './ui'

type Experience = {
  id: number
  title: string
  company: string
  period: string
  description: string | null
  achievements: string[] | null
  technologies: string[] | null
  company_url: string | null
}

type FormState = {
  title: string
  company: string
  period: string
  description: string
  achievements: string
  technologies: string
  company_url: string
}

const EMPTY: FormState = {
  title: '',
  company: '',
  period: '',
  description: '',
  achievements: '',
  technologies: '',
  company_url: '',
}

export function ExperiencePanel() {
  const [items, setItems] = useState<Experience[]>([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Experience | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [busy, setBusy] = useState(false)

  async function load() {
    try {
      setItems(await apiRequest<Experience[]>('/api/experience'))
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not load experience')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  function startCreate() {
    setEditing(null)
    setForm(EMPTY)
    setOpen(true)
  }

  function startEdit(item: Experience) {
    setEditing(item)
    setForm({
      title: item.title,
      company: item.company,
      period: item.period,
      description: item.description ?? '',
      achievements: (item.achievements ?? []).join('\n'),
      technologies: (item.technologies ?? []).join(', '),
      company_url: item.company_url ?? '',
    })
    setOpen(true)
  }

  async function save() {
    setBusy(true)
    try {
      if (editing) {
        await apiRequest(`/api/experience/${editing.id}`, { method: 'PUT', body: JSON.stringify(form) })
        toast.success('Role updated')
      } else {
        await apiRequest('/api/experience', { method: 'POST', body: JSON.stringify(form) })
        toast.success('Role added')
      }
      setOpen(false)
      await load()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not save')
    } finally {
      setBusy(false)
    }
  }

  async function remove(id: number) {
    try {
      await apiRequest(`/api/experience/${id}`, { method: 'DELETE' })
      toast.success('Role removed')
      await load()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not delete')
    }
  }

  return (
    <div>
      <PanelHeader
        action={
          <button
            type="button"
            onClick={startCreate}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background transition-opacity hover:opacity-85"
          >
            <Plus className="h-4 w-4" /> Add role
          </button>
        }
      />

      {loading ? (
        <LoadingState />
      ) : items.length === 0 ? (
        <div className="mt-6">
          <EmptyState title="No roles yet" description="Add the work you want hiring managers to see first." />
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {items.map((item) => (
            <li key={item.id} className="flex flex-wrap items-start justify-between gap-4 px-5 py-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <span className="text-sm text-primary">{item.company}</span>
                </div>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{item.period}</p>
                {item.description ? (
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{item.description}</p>
                ) : null}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  aria-label={`Edit ${item.title}`}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <DeleteButton label={item.title} onConfirm={() => remove(item.id)} />
              </div>
            </li>
          ))}
        </ul>
      )}

      <EditorDialog
        open={open}
        onOpenChange={setOpen}
        title={editing ? 'Edit role' : 'Add role'}
        onSubmit={save}
        submitLabel={editing ? 'Save changes' : 'Add role'}
        busy={busy}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Title" htmlFor="ex-title">
            <input
              id="ex-title"
              required
              className={inputClass}
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
            />
          </Field>
          <Field label="Company" htmlFor="ex-company">
            <input
              id="ex-company"
              required
              className={inputClass}
              value={form.company}
              onChange={(event) => setForm({ ...form, company: event.target.value })}
            />
          </Field>
        </div>

        <Field label="Period" htmlFor="ex-period" hint="e.g. Aug 2025 — Present">
          <input
            id="ex-period"
            required
            className={inputClass}
            value={form.period}
            onChange={(event) => setForm({ ...form, period: event.target.value })}
          />
        </Field>

        <Field label="Description" htmlFor="ex-desc">
          <textarea
            id="ex-desc"
            rows={3}
            className={textareaClass}
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
          />
        </Field>

        <Field label="Achievements" htmlFor="ex-achievements" hint="One per line.">
          <textarea
            id="ex-achievements"
            rows={5}
            className={textareaClass}
            value={form.achievements}
            onChange={(event) => setForm({ ...form, achievements: event.target.value })}
          />
        </Field>

        <Field label="Tech stack" htmlFor="ex-tech" hint="Comma separated.">
          <input
            id="ex-tech"
            className={inputClass}
            value={form.technologies}
            onChange={(event) => setForm({ ...form, technologies: event.target.value })}
          />
        </Field>

        <Field label="Company URL" htmlFor="ex-url" hint="Optional — links the company name in the timeline.">
          <input
            id="ex-url"
            className={inputClass}
            value={form.company_url}
            onChange={(event) => setForm({ ...form, company_url: event.target.value })}
            placeholder="https://lodenix.dev"
          />
        </Field>
      </EditorDialog>
    </div>
  )
}
