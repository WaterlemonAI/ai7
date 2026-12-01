import Image from 'next/image'
import { cn } from '@/lib/utils'

type AnimatedLogoProps = {
  className?: string
  priority?: boolean
  onDark?: boolean
  compact?: boolean
}

export function AnimatedLogo({ className, priority = false, onDark = false, compact = false }: AnimatedLogoProps) {
  const mark = onDark ? 'dark' : 'light'
  const markSize = compact ? 26 : 40

  return (
    <span
      className={cn('ai7-animated-logo', className)}
      style={{ position: 'relative', zIndex: 2, display: 'inline-flex', alignItems: 'center', gap: compact ? 4 : 8, flex: 'none', width: 'auto', height: 'auto', overflow: 'visible', background: 'transparent', color: onDark ? '#fff' : '#294f8f' }}
    >
      <span style={{ fontSize: compact ? 16 : 27, fontWeight: 700, letterSpacing: '-.065em', lineHeight: 1 }}>AI7</span>
      <picture style={{ display: 'inline-flex', width: markSize, height: markSize, alignItems: 'center' }}>
        <source media="(prefers-reduced-motion: reduce)" srcSet={`/brands/ai7-mark-${mark}-still.png`} />
        <Image
          src={`/brands/ai7-mark-${mark}.gif`}
          alt=""
          width={96}
          height={94}
          unoptimized
          priority={priority}
          aria-hidden="true"
          style={{ position: 'static', top: 'auto', left: 'auto', display: 'block', width: markSize, maxWidth: 'none', height: 'auto' }}
        />
      </picture>
    </span>
  )
}
