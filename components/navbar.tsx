'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowUpRight, Globe2 } from 'lucide-react'
import { nav } from '@/lib/site'
import { cn } from '@/lib/utils'
import { SchedulerTrigger } from './scheduler'

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#ededeb] bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-[20px] font-bold tracking-[-.045em] text-[#111]" aria-label="ai7global home">
          <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#111] text-white"><Globe2 className="h-[19px] w-[19px]" strokeWidth={1.8} aria-hidden="true" /></span>
          <span>ai7global</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-[#444] transition-colors hover:text-[#111] aria-[current=page]:text-[#111] aria-[current=page]:underline aria-[current=page]:underline-offset-8"
              aria-current={pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`)) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <SchedulerTrigger
            className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[#111] px-5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#333]"
          >
            Talk to our team
            <ArrowUpRight className="h-4 w-4" />
          </SchedulerTrigger>
        </div>

        <button
          className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full text-[#111] transition-colors hover:bg-[#f7f7f5] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        inert={!open}
        className={cn(
          'overflow-hidden border-t border-border/60 bg-background md:hidden',
          open ? 'max-h-[calc(100dvh-5rem)] overflow-y-auto' : 'max-h-0 border-t-0',
        )}
      >
        <nav className="flex flex-col gap-1 px-5 py-4 sm:px-6" aria-label="Mobile">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-current={pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`)) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <SchedulerTrigger
            onOpen={() => setOpen(false)}
            className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#111] px-4 py-2.5 text-sm font-medium text-white"
          >
            Talk to our team
            <ArrowUpRight className="h-4 w-4" />
          </SchedulerTrigger>
        </nav>
      </div>
    </header>
  )
}
