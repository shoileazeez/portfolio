'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { ChevronDown, Mail, Reply } from 'lucide-react'
import { DeleteButton, EmptyState, LoadingState, PanelHeader, StatusPill, apiRequest, formatDateTime } from './ui'

type Message = {
  id: number
  name: string
  email: string
  subject: string | null
  message: string
  status: 'new' | 'read' | 'replied' | 'archived'
  created_at: string
}

const FILTERS = ['all', 'new', 'read', 'replied', 'archived'] as const
type Filter = (typeof FILTERS)[number]

function tone(status: Message['status']) {
  if (status === 'new') return 'warning' as const
  if (status === 'replied') return 'success' as const
  if (status === 'archived') return 'neutral' as const
  return 'neutral' as const
}

export function InboxPanel({ onChanged }: { onChanged: () => void }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [filter, setFilter] = useState<Filter>('all')
  const [expanded, setExpanded] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    try {
      setMessages(await apiRequest<Message[]>('/api/contacts'))
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not load messages')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  async function setStatus(message: Message, status: Message['status'], options: { silent?: boolean } = {}) {
    try {
      await apiRequest(`/api/contacts/${message.id}`, { method: 'PATCH', body: JSON.stringify({ status }) })
      setMessages((current) => current.map((item) => (item.id === message.id ? { ...item, status } : item)))
      onChanged()
      if (!options.silent) {
        const labels: Record<Message['status'], string> = {
          new: 'Marked as new',
          read: 'Marked as read',
          replied: 'Marked as replied',
          archived: 'Archived',
        }
        toast.success(labels[status])
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not update message')
    }
  }

  async function toggle(message: Message) {
    const next = expanded === message.id ? null : message.id
    setExpanded(next)
    if (next && message.status === 'new') await setStatus(message, 'read', { silent: true })
  }

  async function remove(id: number) {
    try {
      await apiRequest(`/api/contacts/${id}`, { method: 'DELETE' })
      setMessages((current) => current.filter((item) => item.id !== id))
      onChanged()
      toast.success('Message deleted')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not delete message')
    }
  }

  const counts = useMemo(() => {
    const base: Record<Filter, number> = { all: messages.length, new: 0, read: 0, replied: 0, archived: 0 }
    for (const message of messages) base[message.status] += 1
    return base
  }, [messages])

  const visible = useMemo(
    () => (filter === 'all' ? messages : messages.filter((message) => message.status === filter)),
    [messages, filter],
  )

  return (
    <div>
      <PanelHeader />

      <div className="mt-6 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter messages">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            onClick={() => setFilter(item)}
            className={`inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium capitalize transition-colors ${
              filter === item
                ? 'bg-foreground text-background'
                : 'border border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            {item}
            <span className="font-mono text-xs opacity-70">{counts[item]}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingState />
      ) : visible.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={filter === 'all' ? 'Inbox is empty' : 'Nothing in this view'}
            description="When someone sends a message through the site it lands here immediately."
          />
        </div>
      ) : (
        <ul className="mt-5 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {visible.map((message) => {
            const isOpen = expanded === message.id
            return (
              <li key={message.id}>
                <button
                  type="button"
                  onClick={() => toggle(message)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-muted/40"
                >
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border text-muted-foreground">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold">{message.name}</span>
                      <span className="truncate text-xs text-muted-foreground">{message.email}</span>
                      <StatusPill tone={tone(message.status)}>{message.status}</StatusPill>
                    </span>
                    <span className="mt-1 block truncate text-sm text-muted-foreground">
                      {message.subject || 'No subject'}
                    </span>
                    <span className="mt-1.5 block font-mono text-xs text-muted-foreground">
                      {formatDateTime(message.created_at)}
                    </span>
                  </span>
                  <ChevronDown
                    className={`mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen ? (
                  <div className="border-t border-border bg-background/60 px-5 py-5 sm:pl-[4.5rem]">
                    <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.message}</p>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject || 'your message'}`)}`}
                        className="inline-flex h-9 items-center gap-2 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                        onClick={() => setStatus(message, 'replied')}
                      >
                        <Reply className="h-3.5 w-3.5" /> Reply by email
                      </a>

                      {message.status !== 'read' && message.status !== 'replied' ? (
                        <button
                          type="button"
                          onClick={() => setStatus(message, 'read')}
                          className="h-9 rounded-full border border-border px-4 text-xs font-medium transition-colors hover:bg-muted"
                        >
                          Mark read
                        </button>
                      ) : null}

                      {message.status !== 'replied' ? (
                        <button
                          type="button"
                          onClick={() => setStatus(message, 'replied')}
                          className="h-9 rounded-full border border-border px-4 text-xs font-medium transition-colors hover:bg-muted"
                        >
                          Mark replied
                        </button>
                      ) : null}

                      {message.status !== 'archived' ? (
                        <button
                          type="button"
                          onClick={() => setStatus(message, 'archived')}
                          className="h-9 rounded-full border border-border px-4 text-xs font-medium transition-colors hover:bg-muted"
                        >
                          Archive
                        </button>
                      ) : null}

                      <span className="ml-auto">
                        <DeleteButton label="message" onConfirm={() => remove(message.id)} compact={false} />
                      </span>
                    </div>
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
