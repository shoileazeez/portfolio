'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Pencil, Plus, ExternalLink } from 'lucide-react'
import {
  DeleteButton,
  EditorDialog,
  EmptyState,
  Field,
  LoadingState,
  PanelHeader,
  RowAction,
  StatusPill,
  apiRequest,
  inputClass,
  textareaClass,
} from './ui'

type CaseStudy = {
  id: number
  slug: string
  title: string
  problem: string | null
  approach: string | null
  architecture: string | null
  tradeoffs: string | null
  results: string | null
  tags: string[]
  cover_image: string | null
  source_url: string | null
  published: boolean
}

type FormState = {
  title: string
  slug: string
  problem: string
  approach: string
  architecture: string
  tradeoffs: string
  results: string
  tags: string
  cover_image: string
  source_url: string
  published: boolean
}

const EMPTY: FormState = {
  title: '',
  slug: '',
  problem: '',
  approach: '',
  architecture: '',
  tradeoffs: '',
  results: '',
  tags: '',
  cover_image: '',
  source_url: '',
  published: true,
}

export function CaseStudiesPanel() {
  const [items, setItems] = useState<CaseStudy[]>([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<CaseStudy | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [busy, setBusy] = useState(false)

  async function load() {
    try {
      const data = await apiRequest<CaseStudy[]>('/api/case-studies?all=1')
      setItems(data)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not load case studies')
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

  function startEdit(item: CaseStudy) {
    setEditing(item)
    setForm({
      title: item.title,
      slug: item.slug,
      problem: item.problem ?? '',
      approach: item.approach ?? '',
      architecture: item.architecture ?? '',
      tradeoffs: item.tradeoffs ?? '',
      results: item.results ?? '',
      tags: (item.tags ?? []).join(', '),
      cover_image: item.cover_image ?? '',
      source_url: item.source_url ?? '',
      published: item.published,
    })
    setOpen(true)
  }

  async function save() {
    setBusy(true)
    try {
      const payload = { ...form, slug: form.slug.trim() || undefined }
      if (editing) {
        await apiRequest(`/api/case-studies/${editing.id}`, { method: 'PUT', body: JSON.stringify(payload) })
        toast.success('Case study updated')
      } else {
        await apiRequest('/api/case-studies', { method: 'POST', body: JSON.stringify(payload) })
        toast.success('Case study created')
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
      await apiRequest(`/api/case-studies/${id}`, { method: 'DELETE' })
      toast.success('Case study deleted')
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
            <Plus className="h-4 w-4" /> New case study
          </button>
        }
      />

      {loading ? (
        <LoadingState />
      ) : items.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No case studies yet"
            description="Start with the problem a client had, what you built and the result they saw."
          />
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {items.map((item) => (
            <li key={item.id} className="flex flex-wrap items-start justify-between gap-4 px-5 py-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <StatusPill tone={item.published ? 'success' : 'neutral'}>
                    {item.published ? 'Published' : 'Draft'}
                  </StatusPill>
                </div>
                <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{item.problem || 'No problem summary yet.'}</p>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  /work/{item.slug}
                  {(item.tags ?? []).length ? ` · ${item.tags.slice(0, 4).join(' · ')}` : ''}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <RowAction href={`/work/${item.slug}`} label="View case study">
                  <ExternalLink className="h-4 w-4" />
                </RowAction>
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
        title={editing ? 'Edit case study' : 'New case study'}
        description="Markdown is supported in every long field."
        onSubmit={save}
        submitLabel={editing ? 'Save changes' : 'Publish case study'}
        busy={busy}
        wide
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Title" htmlFor="cs-title">
            <input
              id="cs-title"
              required
              className={inputClass}
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder="How to build a production engineering agent"
            />
          </Field>
          <Field label="Slug" htmlFor="cs-slug" hint="Leave blank to generate from the title.">
            <input
              id="cs-slug"
              className={`${inputClass} font-mono`}
              value={form.slug}
              onChange={(event) => setForm({ ...form, slug: event.target.value })}
              placeholder="production-engineering-agent"
            />
          </Field>
        </div>

        <Field label="The problem" htmlFor="cs-problem">
          <textarea
            id="cs-problem"
            className={textareaClass}
            rows={3}
            value={form.problem}
            onChange={(event) => setForm({ ...form, problem: event.target.value })}
            placeholder="What was slow, risky or expensive before you got involved?"
          />
        </Field>

        <Field label="The approach" htmlFor="cs-approach">
          <textarea
            id="cs-approach"
            className={textareaClass}
            rows={4}
            value={form.approach}
            onChange={(event) => setForm({ ...form, approach: event.target.value })}
          />
        </Field>

        <Field label="Architecture" htmlFor="cs-architecture" hint="Use dashes for a bulleted list.">
          <textarea
            id="cs-architecture"
            className={textareaClass}
            rows={4}
            value={form.architecture}
            onChange={(event) => setForm({ ...form, architecture: event.target.value })}
          />
        </Field>

        <Field label="Trade-offs" htmlFor="cs-tradeoffs">
          <textarea
            id="cs-tradeoffs"
            className={textareaClass}
            rows={3}
            value={form.tradeoffs}
            onChange={(event) => setForm({ ...form, tradeoffs: event.target.value })}
          />
        </Field>

        <Field label="Results" htmlFor="cs-results" hint="Concrete numbers land best. Use dashes for bullets.">
          <textarea
            id="cs-results"
            className={textareaClass}
            rows={4}
            value={form.results}
            onChange={(event) => setForm({ ...form, results: event.target.value })}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Tags" htmlFor="cs-tags" hint="Comma separated.">
            <input
              id="cs-tags"
              className={inputClass}
              value={form.tags}
              onChange={(event) => setForm({ ...form, tags: event.target.value })}
              placeholder="AI agents, Jira, Slack"
            />
          </Field>
          <Field label="Cover image URL" htmlFor="cs-cover">
            <input
              id="cs-cover"
              className={inputClass}
              value={form.cover_image}
              onChange={(event) => setForm({ ...form, cover_image: event.target.value })}
              placeholder="/images/work/cover.png"
            />
          </Field>
        </div>

        <Field label="Source link" htmlFor="cs-source" hint="Optional — the original article or repo.">
          <input
            id="cs-source"
            className={inputClass}
            value={form.source_url}
            onChange={(event) => setForm({ ...form, source_url: event.target.value })}
          />
        </Field>

        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-border px-4 py-3">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(event) => setForm({ ...form, published: event.target.checked })}
            className="h-4 w-4 accent-[hsl(var(--primary))]"
          />
          <span>
            <span className="block text-sm font-medium">Published</span>
            <span className="block text-xs text-muted-foreground">Unpublished studies stay hidden from the site.</span>
          </span>
        </label>
      </EditorDialog>
    </div>
  )
}
