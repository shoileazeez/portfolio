'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { ExternalLink, Pencil, Plus } from 'lucide-react'
import {
  DeleteButton,
  EditorDialog,
  EmptyState,
  Field,
  LoadingState,
  PanelHeader,
  RowAction,
  apiRequest,
  inputClass,
  textareaClass,
} from './ui'

type Project = {
  id: number
  title: string
  slug: string
  description: string
  year: string
  tags: string[]
  image: string | null
  cover_image: string | null
  live_demo: string | null
  github: string | null
  overview: string | null
  challenge: string | null
  solution: string | null
  impact: string | null
  platform: string | null
  pypi_url: string | null
  api_docs_url: string | null
}

type FormState = {
  title: string
  slug: string
  year: string
  description: string
  tags: string
  image: string
  live_demo: string
  github: string
  overview: string
  challenge: string
  solution: string
  impact: string
  platform: string
  pypi_url: string
  api_docs_url: string
}

const EMPTY: FormState = {
  title: '',
  slug: '',
  year: String(new Date().getFullYear()),
  description: '',
  tags: '',
  image: '',
  live_demo: '',
  github: '',
  overview: '',
  challenge: '',
  solution: '',
  impact: '',
  platform: '',
  pypi_url: '',
  api_docs_url: '',
}

export function ProjectsPanel() {
  const [items, setItems] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Project | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [busy, setBusy] = useState(false)

  async function load() {
    try {
      setItems(await apiRequest<Project[]>('/api/projects'))
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not load projects')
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

  function startEdit(item: Project) {
    setEditing(item)
    setForm({
      title: item.title,
      slug: item.slug,
      year: item.year,
      description: item.description,
      tags: (item.tags ?? []).join(', '),
      image: item.cover_image || item.image || '',
      live_demo: item.live_demo ?? '',
      github: item.github ?? '',
      overview: item.overview ?? '',
      challenge: item.challenge ?? '',
      solution: item.solution ?? '',
      impact: item.impact ?? '',
      platform: item.platform ?? '',
      pypi_url: item.pypi_url ?? '',
      api_docs_url: item.api_docs_url ?? '',
    })
    setOpen(true)
  }

  async function save() {
    setBusy(true)
    try {
      const payload = {
        ...form,
        slug: form.slug.trim() || undefined,
        image: form.image,
        cover_image: form.image,
      }
      if (editing) {
        await apiRequest(`/api/projects/${editing.id}`, { method: 'PUT', body: JSON.stringify(payload) })
        toast.success('Project updated')
      } else {
        await apiRequest('/api/projects', { method: 'POST', body: JSON.stringify(payload) })
        toast.success('Project added')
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
      await apiRequest(`/api/projects/${id}`, { method: 'DELETE' })
      toast.success('Project deleted')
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
            <Plus className="h-4 w-4" /> New project
          </button>
        }
      />

      {loading ? (
        <LoadingState />
      ) : items.length === 0 ? (
        <div className="mt-6">
          <EmptyState title="No projects yet" description="Add a build, a package or an experiment to the index." />
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {items.map((item) => (
            <li key={item.id} className="flex flex-wrap items-start justify-between gap-4 px-5 py-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">{item.year}</span>
                </div>
                <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{item.description}</p>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  /projects/{item.slug}
                  {(item.tags ?? []).length ? ` · ${item.tags.slice(0, 4).join(' · ')}` : ''}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <RowAction href={`/projects/${item.slug}`} label="View project">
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
        title={editing ? 'Edit project' : 'New project'}
        onSubmit={save}
        submitLabel={editing ? 'Save changes' : 'Add project'}
        busy={busy}
        wide
      >
        <div className="grid gap-5 sm:grid-cols-[1fr_160px]">
          <Field label="Title" htmlFor="pr-title">
            <input
              id="pr-title"
              required
              className={inputClass}
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
            />
          </Field>
          <Field label="Year" htmlFor="pr-year">
            <input
              id="pr-year"
              required
              className={`${inputClass} font-mono`}
              value={form.year}
              onChange={(event) => setForm({ ...form, year: event.target.value })}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Slug" htmlFor="pr-slug" hint="Leave blank to generate from the title.">
            <input
              id="pr-slug"
              className={`${inputClass} font-mono`}
              value={form.slug}
              onChange={(event) => setForm({ ...form, slug: event.target.value })}
            />
          </Field>
          <Field label="Tags" htmlFor="pr-tags" hint="Comma separated.">
            <input
              id="pr-tags"
              className={inputClass}
              value={form.tags}
              onChange={(event) => setForm({ ...form, tags: event.target.value })}
            />
          </Field>
        </div>

        <Field label="Short description" htmlFor="pr-desc">
          <textarea
            id="pr-desc"
            required
            rows={2}
            className={textareaClass}
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
          />
        </Field>

        <Field label="Overview" htmlFor="pr-overview">
          <textarea
            id="pr-overview"
            rows={3}
            className={textareaClass}
            value={form.overview}
            onChange={(event) => setForm({ ...form, overview: event.target.value })}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Challenge" htmlFor="pr-challenge">
            <textarea
              id="pr-challenge"
              rows={4}
              className={textareaClass}
              value={form.challenge}
              onChange={(event) => setForm({ ...form, challenge: event.target.value })}
            />
          </Field>
          <Field label="Solution" htmlFor="pr-solution">
            <textarea
              id="pr-solution"
              rows={4}
              className={textareaClass}
              value={form.solution}
              onChange={(event) => setForm({ ...form, solution: event.target.value })}
            />
          </Field>
          <Field label="Impact" htmlFor="pr-impact">
            <textarea
              id="pr-impact"
              rows={4}
              className={textareaClass}
              value={form.impact}
              onChange={(event) => setForm({ ...form, impact: event.target.value })}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Live demo URL" htmlFor="pr-demo">
            <input
              id="pr-demo"
              className={inputClass}
              value={form.live_demo}
              onChange={(event) => setForm({ ...form, live_demo: event.target.value })}
            />
          </Field>
          <Field label="Repository URL" htmlFor="pr-github">
            <input
              id="pr-github"
              className={inputClass}
              value={form.github}
              onChange={(event) => setForm({ ...form, github: event.target.value })}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Cover image URL" htmlFor="pr-image">
            <input
              id="pr-image"
              className={inputClass}
              value={form.image}
              onChange={(event) => setForm({ ...form, image: event.target.value })}
              placeholder="/images/work/cover.png"
            />
          </Field>
          <Field label="Platform" htmlFor="pr-platform" hint="e.g. PyPI, SaaS, open source">
            <input
              id="pr-platform"
              className={inputClass}
              value={form.platform}
              onChange={(event) => setForm({ ...form, platform: event.target.value })}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Package URL" htmlFor="pr-pypi" hint="Optional">
            <input
              id="pr-pypi"
              className={inputClass}
              value={form.pypi_url}
              onChange={(event) => setForm({ ...form, pypi_url: event.target.value })}
            />
          </Field>
          <Field label="API docs URL" htmlFor="pr-docs" hint="Optional">
            <input
              id="pr-docs"
              className={inputClass}
              value={form.api_docs_url}
              onChange={(event) => setForm({ ...form, api_docs_url: event.target.value })}
            />
          </Field>
        </div>
      </EditorDialog>
    </div>
  )
}
