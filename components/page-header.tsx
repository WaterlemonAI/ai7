import { formatBrand } from '@/lib/brand-text'

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <section className="site-page-header relative overflow-hidden border-b border-border">
      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-32 text-center sm:px-6 sm:pt-36 md:pb-24 md:pt-44">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{formatBrand(eyebrow)}</p>
        <h1 className="mx-auto mt-5 max-w-4xl text-balance text-4xl font-medium leading-[1.08] tracking-[-.05em] sm:text-5xl md:text-7xl">{formatBrand(title)}</h1>
        {description ? (
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {formatBrand(description)}
          </p>
        ) : null}
      </div>
    </section>
  )
}
