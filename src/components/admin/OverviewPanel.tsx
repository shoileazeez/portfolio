'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Inbox } from 'lucide-react'
import { LoadingState, StatusPill, formatDateTime } from './ui'

type Overview = {
  counts: {
    case_studies: number
    case_studies_published: number
    projects: number
    posts: number
    contacts: number
    contacts_new: number
    views: number
    agent_runs: number
  }
  contacts: { id: number; name: string; email: string; subject: string | null; status: string; created_at: string }[]
  runs: { id: number; ran_at: string; status: string; summary: string | null; pr_links: string[] | null }[]
}

export function OverviewPanel({ onNavigate }: { onNavigate: (section: 'case-studies' | 'projects' | 'writing' | 'inbox') => void }) {
  const [data, setData] = useState<Overview | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/admin/overview', { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Could not load overview')
        return response.json()
      })
      .then((payload) => {
        if (!cancelled) setData(payload)
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  if (loading) return <LoadingState label="Reading the database…" />
  if (error || !data) return <p className="text-sm text-destructive">{error ?? 'Overview unavailable.'}</p>

  const { counts } = data
  const tiles = [
    {
      label: 'Published studies',
      value: counts.case_studies_published,
      note: `${counts.case_studies} total`,
      target: 'case-studies' as const,
    },
    { label: 'Projects', value: counts.projects, note: 'in the index', target: 'projects' as const },
    {
      label: 'Posts',
      value: counts.posts,
      note: `${counts.views} view${counts.views === 1 ? '' : 's'}`,
      target: 'writing' as const,
    },
    { label: 'New messages', value: counts.contacts_new, note: `${counts.contacts} lifetime`, target: 'inbox' as const },
  ]

  return (
    <div className="space-y-10">
      <section aria-label="At a glance" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((tile) => (
          <button
            key={tile.label}
            type="button"
            onClick={() => onNavigate(tile.target)}
            className="panel group p-5 text-left transition-colors hover:border-foreground/25"
          >
            <span className="eyebrow block">{tile.label}</span>
            <span className="mt-3 flex items-end justify-between gap-2">
              <span className="text-4xl font-semibold tracking-[-0.03em]">{String(tile.value).padStart(2, '0')}</span>
              <span className="pb-1 font-mono text-xs text-muted-foreground transition-colors group-hover:text-primary">
                {tile.note}
              </span>
            </span>
          </button>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="panel overflow-hidden" aria-label="Latest messages">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="text-sm font-semibold tracking-[-0.01em]">Latest messages</h2>
            <button
              type="button"
              onClick={() => onNavigate('inbox')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary"
            >
              Open inbox <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {data.contacts.length === 0 ? (
            <p className="flex items-center gap-2.5 px-5 py-8 text-sm text-muted-foreground">
              <Inbox className="h-4 w-4" /> Nothing yet — inquiries will show up here.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {data.contacts.map((message) => (
                <li key={message.id} className="px-5 py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{message.name}</p>
                      <p className="truncate text-sm text-muted-foreground">{message.subject || 'No subject'}</p>
                    </div>
                    <StatusPill tone={message.status === 'new' ? 'warning' : 'neutral'}>{message.status}</StatusPill>
                  </div>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">{formatDateTime(message.created_at)}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel overflow-hidden" aria-label="Agent activity">
          <div className="border-b border-border px-5 py-4">
            <h2 className="text-sm font-semibold tracking-[-0.01em]">Agent activity</h2>
          </div>

          {data.runs.length === 0 ? (
            <p className="px-5 py-8 text-sm text-muted-foreground">No runs recorded yet.</p>
          ) : (
            <ul className="divide-y divide-border">
              {data.runs.map((run) => (
                <li key={run.id} className="px-5 py-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm leading-relaxed">{run.summary}</p>
                    <StatusPill tone={run.status === 'success' ? 'success' : 'danger'}>{run.status}</StatusPill>
                  </div>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">
                    {formatDateTime(run.ran_at)} · {run.pr_links?.length ?? 0} PR
                    {(run.pr_links?.length ?? 0) === 1 ? '' : 's'}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="panel flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <h2 className="text-sm font-semibold">Keep the site current</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Anything you publish here appears on the public site immediately — no deploy needed.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('case-studies')}
            className="h-9 rounded-full border border-border px-4 text-sm font-medium transition-colors hover:bg-muted"
          >
            Write a case study
          </button>
          <button
            type="button"
            onClick={() => onNavigate('writing')}
            className="h-9 rounded-full border border-border px-4 text-sm font-medium transition-colors hover:bg-muted"
          >
            Draft a post
          </button>
        </div>
      </section>
    </div>
  )
}
