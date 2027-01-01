'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Elements opt in with `data-reveal`. The hidden state is scoped to `.reveal-ready`
// (added by a tiny inline script before paint), so without JS everything stays visible.
export function ScrollReveal() {
  const pathname = usePathname()

  useEffect(() => {
    const pending = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal-visible])'))
    if (pending.length === 0) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pending.forEach((element) => element.setAttribute('data-reveal-visible', 'true'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal-visible', 'true')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    pending.forEach((element) => observer.observe(element))

    // Safety net: never leave content hidden if the observer never fires.
    const fallback = window.setTimeout(() => {
      pending.forEach((element) => {
        const rect = element.getBoundingClientRect()
        if (rect.top < window.innerHeight) element.setAttribute('data-reveal-visible', 'true')
      })
    }, 1600)

    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
    }
  }, [pathname])

  return null
}
