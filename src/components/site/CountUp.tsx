'use client'

import { useEffect, useState } from 'react'

export function CountUp({ value, duration = 700 }: { value: string; duration?: number }) {
  const target = Number.parseInt(value.replace(/\D/g, ''), 10)
  const padding = value.length
  const [current, setCurrent] = useState<number | null>(null)

  useEffect(() => {
    if (Number.isNaN(target)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(target)
      return
    }

    let frame = 0
    const start = performance.now()

    function tick(now: number) {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrent(Math.round(target * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  if (Number.isNaN(target)) return <>{value}</>

  const shown = current === null ? 0 : current
  return <>{String(shown).padStart(padding, '0')}</>
}
