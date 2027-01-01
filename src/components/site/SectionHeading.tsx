export function SectionHeading({
  label,
  title,
  description,
  align = 'left',
}: {
  label: string
  title: string
  description?: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="h-px w-6 bg-primary" aria-hidden="true" />
        <span className="eyebrow text-foreground">{label}</span>
      </div>
      <h2 className="display mt-4 text-3xl sm:text-[2.5rem] sm:leading-[1.1]">{title}</h2>
      {description ? <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">{description}</p> : null}
    </div>
  )
}
