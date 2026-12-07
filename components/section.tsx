type SectionProps = {
  id: string
  index: string
  label: string
  title: string
  children: React.ReactNode
}

export function Section({ id, index, label, title, children }: SectionProps) {
  return (
    <section aria-labelledby={id} className="mx-auto max-w-5xl px-4 py-10 md:py-12">
      <div className="grid gap-3 md:grid-cols-[9rem_1fr] md:gap-8">
        <p className="flex gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground md:flex-col md:gap-1 md:pt-2">
          <span className="font-bold text-primary">{index}</span>
          <span>{label}</span>
        </p>
        <div className="min-w-0">
          <h2 id={id} className="mb-5 text-2xl font-bold tracking-tight md:text-3xl">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </section>
  )
}
