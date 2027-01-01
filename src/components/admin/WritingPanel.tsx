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

type Post = {
  id: number
  title: string
  slug: string
  description: string
  excerpt: string | null
  date: string
  read_time: string | null
  tags: string[] | null
  cover_image: string | null
  external_url: string | null
  views?: number
}

type FormState = {
  title: string
  slug: string
  date: string
  read_time: string
  description: string
  excerpt: string
  tags: string
  cover_image: string
  external_url: string
  content: string
}

const today = new Date().toISOString().slice(0, 10)

const EMPTY: FormState = {
  title: '',
  slug: '',
  date: today,
  read_time: '',
  description: '',
  excerpt: '',
  tags: '',
  cover_image: '',
  external_url: '',
  content: '',
}

export function WritingPanel() {
  const [items, setItems] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Post | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [busy, setBusy] = useState(false)

  async function load() {
    try {
      setItems(await apiRequest<Post[]>('/api/blogs'))
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not load posts')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function startEdit(post: Post) {
    setEditing(post)
    try {
      const full = await apiRequest<Post & { content: string }>(`/api/blogs/${post.id}`)
      setForm({
        title: full.title,
        slug: full.slug,
        date: full.date?.slice(0, 10) ?? today,
        read_time: full.read_time ?? '',
        description: full.description,
        excerpt: full.excerpt ?? '',
        tags: (full.tags ?? []).join(', '),
        cover_image: full.cover_image ?? '',
        external_url: full.external_url ?? '',
        content: full.content ?? '',
      })
      setOpen(true)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not open post')
    }
  }

  function startCreate() {
    setEditing(null)
    setForm(EMPTY)
    setOpen(true)
  }

  async function save() {
    setBusy(true)
    try {
      const payload = { ...form, slug: form.slug.trim() || undefined }
      if (editing) {
        await apiRequest(`/api/blogs/${editing.id}`, { method: 'PUT', body: JSON.stringify(payload) })
        toast.success('Post updated')
      } else {
        await apiRequest('/api/blogs', { method: 'POST', body: JSON.stringify(payload) })
        toast.success('Post published')
      }
      setOpen(false)
      await load()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not save post')
    } finally {
      setBusy(false)
    }
  }

  async function remove(id: number) {
    try {
      await apiRequest(`/api/blogs/${id}`, { method: 'DELETE' })
      toast.success('Post deleted')
      await load()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not delete post')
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
            <Plus className="h-4 w-4" /> New post
          </button>
        }
      />

      {loading ? (
        <LoadingState />
      ) : items.length === 0 ? (
        <div className="mt-6">
          <EmptyState title="No posts yet" description="Write up something you shipped, fixed or learned this week." />
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {items.map((post) => (
            <li key={post.id} className="flex flex-wrap items-start justify-between gap-4 px-5 py-4">
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold">{post.title}</h3>
                <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{post.excerpt || post.description}</p>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  {post.date?.slice(0, 10)} · /writing/{post.slug}
                  {post.read_time ? ` · ${post.read_time}` : ''}
                  {typeof post.views === 'number' ? ` · ${post.views} views` : ''}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <RowAction href={`/writing/${post.slug}`} label="View post">
                  <ExternalLink className="h-4 w-4" />
                </RowAction>
                <button
                  type="button"
                  onClick={() => startEdit(post)}
                  aria-label={`Edit ${post.title}`}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <DeleteButton label={post.title} onConfirm={() => remove(post.id)} />
              </div>
            </li>
          ))}
        </ul>
      )}

      <EditorDialog
        open={open}
        onOpenChange={setOpen}
        title={editing ? 'Edit post' : 'New post'}
        description="Markdown is supported in the body."
        onSubmit={save}
        submitLabel={editing ? 'Save changes' : 'Publish post'}
        busy={busy}
        wide
      >
        <div className="grid gap-5 sm:grid-cols-[1fr_180px]">
          <Field label="Title" htmlFor="bl-title">
            <input
              id="bl-title"
              required
              className={inputClass}
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
            />
          </Field>
          <Field label="Date" htmlFor="bl-date">
            <input
              id="bl-date"
              type="date"
              required
              className={`${inputClass} font-mono`}
              value={form.date}
              onChange={(event) => setForm({ ...form, date: event.target.value })}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Slug" htmlFor="bl-slug" hint="Leave blank to generate from the title.">
            <input
              id="bl-slug"
              className={`${inputClass} font-mono`}
              value={form.slug}
              onChange={(event) => setForm({ ...form, slug: event.target.value })}
            />
          </Field>
          <Field label="Read time" htmlFor="bl-read" hint="Optional, e.g. 6 min read">
            <input
              id="bl-read"
              className={inputClass}
              value={form.read_time}
              onChange={(event) => setForm({ ...form, read_time: event.target.value })}
            />
          </Field>
        </div>

        <Field label="Card excerpt" htmlFor="bl-excerpt" hint="One or two lines shown on the home page.">
          <textarea
            id="bl-excerpt"
            rows={2}
            className={textareaClass}
            value={form.excerpt}
            onChange={(event) => setForm({ ...form, excerpt: event.target.value })}
          />
        </Field>

        <Field label="Description" htmlFor="bl-desc">
          <textarea
            id="bl-desc"
            required
            rows={2}
            className={textareaClass}
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Tags" htmlFor="bl-tags" hint="Comma separated.">
            <input
              id="bl-tags"
              className={inputClass}
              value={form.tags}
              onChange={(event) => setForm({ ...form, tags: event.target.value })}
            />
          </Field>
          <Field label="Cover image URL" htmlFor="bl-cover">
            <input
              id="bl-cover"
              className={inputClass}
              value={form.cover_image}
              onChange={(event) => setForm({ ...form, cover_image: event.target.value })}
            />
          </Field>
        </div>

        <Field
          label="External URL"
          htmlFor="bl-external"
          hint="Optional — for articles published elsewhere (e.g. LinkedIn). The card links out and /writing/slug redirects there."
        >
          <input
            id="bl-external"
            className={inputClass}
            value={form.external_url}
            onChange={(event) => setForm({ ...form, external_url: event.target.value })}
            placeholder="https://www.linkedin.com/pulse/..."
          />
        </Field>

        <Field label="Body (markdown)" htmlFor="bl-content">
          <textarea
            id="bl-content"
            required
            rows={12}
            className={`${textareaClass} font-mono text-[13px]`}
            value={form.content}
            onChange={(event) => setForm({ ...form, content: event.target.value })}
            placeholder={'## The problem\n\nWrite your note here...'}
          />
        </Field>
      </EditorDialog>
    </div>
  )
}
