export function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items]

  return (
    <div className="marquee-mask relative overflow-hidden border-b border-border bg-card/50 py-4" aria-label={items.join(', ')}>
      <div className="marquee-track flex w-max">
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            aria-hidden={index >= items.length}
            className="flex items-center gap-8 pr-8 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
          >
            {item}
            <span className="h-1 w-1 shrink-0 rounded-full bg-primary" />
          </span>
        ))}
      </div>
    </div>
  )
}
