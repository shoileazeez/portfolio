'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

export function AdminLogin({ avatar, name = 'Shoile Abdulazeez' }: { avatar?: string | null; name?: string }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const router = useRouter()

  useEffect(() => {
    try {
      if (sessionStorage.getItem('admin-auth-required')) {
        sessionStorage.removeItem('admin-auth-required')
        toast.error('Please sign in to continue.')
      }
    } catch {
      // Storage blocked — nothing to announce.
    }
  }, [])

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError(null)

    try {
      const response = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      })

      const payload = await response.json().catch(() => ({}))

      if (!response.ok) {
        setError(payload.error || 'Could not sign in.')
        return
      }

      toast.success('Signed in — welcome back')
      router.replace('/admin/dashboard')
      router.refresh()
    } catch {
      setError('Network error — try again.')
      toast.error('Network error — check your connection.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[1fr_1.05fr]">
      <section className="relative hidden flex-col justify-between overflow-hidden bg-console p-10 text-console-foreground lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
          aria-hidden="true"
        />

        <div className="relative flex items-center gap-2.5">
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatar} alt="" className="h-8 w-8 rounded-lg border border-console-border object-cover" />
          ) : (
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-mono text-xs font-semibold text-primary-foreground">
              SA
            </span>
          )}
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-console-muted">Portfolio control room</span>
        </div>

        <div className="relative max-w-md">
          <h1 className="display text-4xl leading-[1.08]">Your work, editable in one quiet place.</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-console-muted">
            Publish case studies, ship project notes, answer inquiries and keep your profile current — everything on the
            public site reads straight from what you write here.
          </p>

          <div className="mt-10 rounded-xl border border-console-border bg-black/20 p-5 font-mono text-sm">
            <p className="text-console-muted">$ whoami</p>
            <p className="mt-1 text-console-foreground">shoile · admin</p>
            <p className="mt-3 text-console-muted">$ status</p>
            <p className="mt-1 text-console-foreground">
              session required<span className="animate-cursor text-primary">▌</span>
            </p>
          </div>
        </div>

        <p className="relative font-mono text-xs text-console-muted">Next.js · PostgreSQL · Vercel</p>
      </section>

      <section className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>

          <div className="mt-10 flex items-center gap-3">
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatar} alt="" className="h-9 w-9 rounded-lg border border-border object-cover lg:hidden" />
            ) : (
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary font-mono text-xs font-semibold text-primary-foreground lg:hidden">
                SA
              </span>
            )}
            <span className="eyebrow text-foreground">Admin</span>
          </div>

          <h2 className="display mt-3 text-3xl sm:text-4xl">Sign in</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Use the admin account tied to this portfolio. Sessions last 12 hours.
          </p>

          <form onSubmit={handleSubmit} className="mt-9 space-y-5">
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@domain.com"
                className="h-11 w-full rounded-xl border border-input bg-card px-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••••"
                  className="h-11 w-full rounded-xl border border-input bg-card pl-3.5 pr-11 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error ? (
              <p
                role="alert"
                className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
              >
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-opacity hover:opacity-85 disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
              {busy ? 'Signing in' : 'Enter dashboard'}
              {!busy ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
            </button>
          </form>

          <p className="mt-8 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
            Access is limited to registered admin identities. Forgotten password? Run the <code className="font-mono">create-admin</code>{' '}
            script locally to reset credentials.
          </p>
        </div>
      </section>
    </main>
  )
}
