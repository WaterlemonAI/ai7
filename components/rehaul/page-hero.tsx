import type { ReactNode } from 'react'

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: ReactNode; description: string; children?: ReactNode }) {
  return (
    <header className="site-page-hero mx-auto w-full max-w-7xl px-5 pb-16 pt-32 text-center sm:px-6 md:pb-24 md:pt-44">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{eyebrow}</p>
      <h1 className="mx-auto mt-6 max-w-5xl font-serif text-5xl font-medium leading-[1.07] tracking-[-0.06em] text-foreground sm:text-7xl lg:text-[6.25rem]">{title}</h1>
      <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-muted-foreground">{description}</p>
      {children}
    </header>
  )
}

export function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: ReactNode; copy?: string }) {
  return (
    <div className="site-section-heading mx-auto flex max-w-4xl flex-col items-center gap-5 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] opacity-70">{eyebrow}</p>
      <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-[-0.05em] sm:text-6xl">{title}</h2>
      {copy && <p className="max-w-2xl leading-7 opacity-70">{copy}</p>}
    </div>
  )
}

export function ClaimNote({ children }: { children: ReactNode }) {
  return <small className="mt-auto font-mono text-[9px] uppercase leading-5 tracking-[0.04em] text-muted-foreground">{children}</small>
}
