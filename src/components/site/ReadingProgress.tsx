'use client'

import { useEffect, useState } from 'react'

export function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function update() {
      const article = document.getElementById('article-body')
      if (!article) return
      const top = article.getBoundingClientRect().top + window.scrollY - 120
      const total = article.offsetHeight - window.innerHeight + 200
      const scrolled = window.scrollY - top
      const ratio = total > 0 ? Math.min(1, Math.max(0, scrolled / total)) : 0
      setProgress(ratio)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent" aria-hidden="true">
      <div
        className="h-full origin-left bg-primary transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  )
}
