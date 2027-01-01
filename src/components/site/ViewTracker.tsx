'use client'

import { useEffect } from 'react'

export function ViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    const key = `viewed:${slug}`
    try {
      if (sessionStorage.getItem(key)) return
      sessionStorage.setItem(key, '1')
    } catch {
      // Storage can be blocked in embedded contexts — the view still counts once per mount.
    }
    fetch(`/api/blogs/${slug}/view`, { method: 'POST', keepalive: true }).catch(() => {})
  }, [slug])

  return null
}
