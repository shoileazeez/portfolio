'use client'

import { useState, type ReactNode } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Loader2, Trash2 } from 'lucide-react'

export const inputClass =
  'h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary'

export const textareaClass =
  'w-full resize-y rounded-lg border border-input bg-background px-3 py-2.5 text-sm leading-relaxed outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary'

export function Field({
  label,
  htmlFor,
  hint,
  children,
  className = '',
}: {
  label: string
  htmlFor?: string
  hint?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label htmlFor={htmlFor} className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
        {label}
      </label>
      {children}
      {hint ? <p className="text-xs leading-relaxed text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

export function PanelHeader({
  action,
}: {
  action?: ReactNode
}) {
  if (!action) return null
  return <div className="flex flex-wrap items-center justify-end gap-3">{action}</div>
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border border-dashed border-border px-6 py-14 text-center">
      <p className="text-sm font-semibold">{title}</p>
      <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">{description}</p>
    </div>
  )
}

export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 py-10 text-sm text-muted-foreground">
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      {label}
    </div>
  )
}

export function StatusPill({ tone, children }: { tone: 'neutral' | 'success' | 'warning' | 'danger'; children: ReactNode }) {
  const tones = {
    neutral: 'bg-muted text-muted-foreground',
    success: 'bg-success/15 text-success',
    warning: 'bg-accent/20 text-foreground',
    danger: 'bg-destructive/15 text-destructive',
  }
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 font-mono text-xs ${tones[tone]}`}>
      {children}
    </span>
  )
}

export function EditorDialog({
  open,
  onOpenChange,
  title,
  description,
  onSubmit,
  submitLabel,
  busy,
  children,
  wide = false,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  onSubmit: () => void
  submitLabel: string
  busy?: boolean
  children: ReactNode
  wide?: boolean
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`max-h-[88vh] overflow-y-auto p-0 ${wide ? 'sm:max-w-3xl' : 'sm:max-w-xl'}`}
      >
        <DialogHeader className="border-b border-border px-6 py-5">
          <DialogTitle className="text-lg font-semibold tracking-[-0.01em]">{title}</DialogTitle>
          {description ? <DialogDescription className="text-sm text-muted-foreground">{description}</DialogDescription> : null}
        </DialogHeader>

        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit()
          }}
        >
          <div className="space-y-5 px-6 py-6">{children}</div>
          <div className="sticky bottom-0 flex items-center justify-end gap-2 border-t border-border bg-card px-6 py-4">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="h-10 rounded-full border border-border px-4 text-sm font-medium transition-colors hover:bg-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
              {submitLabel}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function DeleteButton({
  onConfirm,
  label = 'this item',
  compact = true,
}: {
  onConfirm: () => Promise<void> | void
  label?: string
  compact?: boolean
}) {
  const [confirming, setConfirming] = useState(false)
  const [busy, setBusy] = useState(false)

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        aria-label={`Delete ${label}`}
        title={`Delete ${label}`}
        className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5">
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true)
          try {
            await onConfirm()
          } finally {
            setBusy(false)
            setConfirming(false)
          }
        }}
        className="inline-flex h-9 items-center rounded-lg bg-destructive px-3 text-xs font-semibold text-destructive-foreground disabled:opacity-60"
      >
        {busy ? 'Deleting…' : compact ? 'Confirm' : 'Confirm delete'}
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="h-9 rounded-lg border border-border px-3 text-xs font-medium transition-colors hover:bg-muted"
      >
        Keep
      </button>
    </span>
  )
}

export function RowAction({
  href,
  label,
  children,
}: {
  href?: string
  label: string
  children: ReactNode
}) {
  const className =
    'grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground'

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={className}>
        {children}
      </a>
    )
  }

  return (
    <span aria-label={label} title={label} className={className}>
      {children}
    </span>
  )
}

export async function apiRequest<T = unknown>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers ?? {}) },
  })

  if (response.status === 401) {
    try {
      sessionStorage.setItem('admin-auth-required', '1')
    } catch {
      // Storage blocked — the redirect still protects the data.
    }
    window.location.assign('/admin')
    throw new Error('Session expired. Sign in again.')
  }

  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    const firstIssue = payload?.issues ? Object.values(payload.issues).flat()[0] : null
    throw new Error(typeof firstIssue === 'string' ? firstIssue : payload?.error || 'Something went wrong.')
  }
  return payload as T
}

export function formatDateTime(value: string | Date | null | undefined) {
  if (!value) return ''
  const date = typeof value === 'string' ? new Date(value) : value
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date)
}
