'use client'

import { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowUpRight,
  Briefcase,
  FileText,
  FolderKanban,
  Inbox,
  KeyRound,
  LayoutDashboard,
  LogOut,
  UserRound,
} from 'lucide-react'
import { OverviewPanel } from './OverviewPanel'
import { CaseStudiesPanel } from './CaseStudiesPanel'
import { ProjectsPanel } from './ProjectsPanel'
import { WritingPanel } from './WritingPanel'
import { InboxPanel } from './InboxPanel'
import { ExperiencePanel } from './ExperiencePanel'
import { ProfilePanel } from './ProfilePanel'
import { SecurityPanel } from './SecurityPanel'

type SectionKey = 'overview' | 'case-studies' | 'projects' | 'writing' | 'inbox' | 'experience' | 'profile' | 'security'

const SECTIONS: {
  key: SectionKey
  label: string
  description: string
  group: string
  icon: typeof LayoutDashboard
}[] = [
  {
    key: 'overview',
    label: 'Overview',
    description: 'What is live, what came in, and how the agent has been running.',
    group: 'Pulse',
    icon: LayoutDashboard,
  },
  {
    key: 'case-studies',
    label: 'Case studies',
    description: 'Long-form proof of how you solve problems — the heart of the work section.',
    group: 'Content',
    icon: FileText,
  },
  {
    key: 'projects',
    label: 'Projects',
    description: 'Shipped builds, packages and experiments in the project index.',
    group: 'Content',
    icon: FolderKanban,
  },
  {
    key: 'writing',
    label: 'Writing',
    description: 'Field notes published to the writing section.',
    group: 'Content',
    icon: FileText,
  },
  {
    key: 'inbox',
    label: 'Inbox',
    description: 'People who reached out through the contact form.',
    group: 'Operations',
    icon: Inbox,
  },
  {
    key: 'experience',
    label: 'Experience',
    description: 'The roles and timeline shown in the about section.',
    group: 'Operations',
    icon: Briefcase,
  },
  {
    key: 'profile',
    label: 'Profile',
    description: 'Name, headline, bio and contact links used across the site.',
    group: 'Site',
    icon: UserRound,
  },
  {
    key: 'security',
    label: 'Security',
    description: 'Change the password used to sign in to this control room.',
    group: 'Site',
    icon: KeyRound,
  },
]

export function AdminDashboard({ avatar, name = 'Shoile Abdulazeez' }: { avatar?: string | null; name?: string }) {
  const [section, setSection] = useState<SectionKey>('overview')
  const [email, setEmail] = useState<string | null>(null)
  const [newMessages, setNewMessages] = useState<number>(0)
  const router = useRouter()

  const refreshBadge = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/overview', { cache: 'no-store' })
      if (response.ok) {
        const data = await response.json()
        setNewMessages(data?.counts?.contacts_new ?? 0)
      }
    } catch {
      // Badge is non-critical; the overview panel surfaces real errors.
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    fetch('/api/admin/auth/verify', { cache: 'no-store' })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!cancelled && data?.email) setEmail(data.email)
      })
      .catch(() => {})
    refreshBadge()
    return () => {
      cancelled = true
    }
  }, [refreshBadge])

  async function handleLogout() {
    const toastId = toast.loading('Signing out…')
    await fetch('/api/admin/auth/logout', { method: 'POST' }).catch(() => {})
    toast.success('Signed out', { id: toastId })
    router.replace('/admin')
  }

  const active = SECTIONS.find((item) => item.key === section) ?? SECTIONS[0]

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[264px_1fr]">
      <aside className="flex flex-col bg-console text-console-foreground lg:sticky lg:top-0 lg:h-screen">
        <div className="flex items-center justify-between gap-3 px-5 py-5 lg:px-6">
          <Link href="/" className="flex items-center gap-3">
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatar} alt="" className="h-9 w-9 rounded-xl border border-console-border object-cover" />
            ) : (
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary font-mono text-xs font-semibold text-primary-foreground">
                SA
              </span>
            )}
            <span className="flex min-w-0 flex-col">
              <span className="text-sm font-semibold leading-tight">Control room</span>
              <span className="truncate font-mono text-xs text-console-muted">portfolio · admin</span>
            </span>
          </Link>
        </div>

        <nav aria-label="Admin sections" className="lg:flex-1 lg:overflow-y-auto">
          <div className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:space-y-6 lg:px-4 lg:pb-0">
            {['Pulse', 'Content', 'Operations', 'Site'].map((group) => (
              <div key={group} className="lg:mt-4">
                <p className="hidden px-2 pb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-console-muted lg:block">
                  {group}
                </p>
                <ul className="flex gap-1 lg:flex-col lg:gap-0.5">
                  {SECTIONS.filter((item) => item.group === group).map((item) => {
                    const isActive = item.key === section
                    return (
                      <li key={item.key} className="shrink-0">
                        <button
                          type="button"
                          onClick={() => setSection(item.key)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                            isActive
                              ? 'bg-console-foreground/10 font-semibold text-console-foreground'
                              : 'text-console-muted hover:bg-console-foreground/5 hover:text-console-foreground'
                          }`}
                        >
                          <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span className="whitespace-nowrap">{item.label}</span>
                          {item.key === 'inbox' && newMessages > 0 ? (
                            <span className="ml-auto hidden rounded-full bg-primary px-1.5 py-0.5 font-mono text-[11px] font-semibold text-primary-foreground lg:inline">
                              {newMessages}
                            </span>
                          ) : null}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        <div className="mt-4 hidden border-t border-console-border px-4 py-4 lg:block">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-console-muted transition-colors hover:bg-console-foreground/5 hover:text-console-foreground"
          >
            View live site
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <div className="mt-2 flex items-center justify-between gap-2 rounded-lg px-3 py-2">
            <span className="min-w-0">
              <span className="block truncate text-xs font-medium text-console-foreground">{email ?? 'Signed in'}</span>
              <span className="font-mono text-[11px] text-console-muted">session · 12h</span>
            </span>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Sign out"
              title="Sign out"
              className="grid h-8 w-8 place-items-center rounded-lg border border-console-border text-console-muted transition-colors hover:border-console-foreground/40 hover:text-console-foreground"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-console-border px-5 py-3 lg:hidden">
          <a href="/" target="_blank" rel="noopener noreferrer" className="text-sm text-console-muted">
            View live site ↗
          </a>
          <button type="button" onClick={handleLogout} className="text-sm text-console-muted">
            Sign out
          </button>
        </div>
      </aside>

      <main className="min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-5xl">
          <header className="mb-8 border-b border-border pb-6">
            <p className="eyebrow">{active.group}</p>
            <h1 className="display mt-2 text-3xl sm:text-4xl">{active.label}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{active.description}</p>
          </header>

          {section === 'overview' ? <OverviewPanel onNavigate={setSection} /> : null}
          {section === 'case-studies' ? <CaseStudiesPanel /> : null}
          {section === 'projects' ? <ProjectsPanel /> : null}
          {section === 'writing' ? <WritingPanel /> : null}
          {section === 'inbox' ? <InboxPanel onChanged={refreshBadge} /> : null}
          {section === 'experience' ? <ExperiencePanel /> : null}
          {section === 'profile' ? <ProfilePanel /> : null}
          {section === 'security' ? <SecurityPanel /> : null}
        </div>
      </main>
    </div>
  )
}
