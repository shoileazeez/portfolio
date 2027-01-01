'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export function AdminAuthWrapper({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<'checking' | 'allowed'>('checking')
  const router = useRouter()

  useEffect(() => {
    let cancelled = false

    async function check() {
      try {
        const response = await fetch('/api/admin/auth/verify', { credentials: 'include', cache: 'no-store' })
        if (!response.ok) {
          try {
            sessionStorage.setItem('admin-auth-required', '1')
          } catch {
            // Storage blocked — the redirect still protects the dashboard.
          }
          if (!cancelled) router.replace('/admin')
          return
        }
        if (!cancelled) setStatus('allowed')
      } catch {
        try {
          sessionStorage.setItem('admin-auth-required', '1')
        } catch {
          // Storage blocked — the redirect still protects the dashboard.
        }
        if (!cancelled) router.replace('/admin')
      }
    }

    check()
    return () => {
      cancelled = true
    }
  }, [router])

  if (status === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background" role="status" aria-live="polite">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" aria-hidden="true" />
          Verifying session
        </div>
      </div>
    )
  }

  return <>{children}</>
}
