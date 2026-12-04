import Image from 'next/image'
import { cn } from '@/lib/utils'

type AnimatedLogoProps = {
  className?: string
  priority?: boolean
  onDark?: boolean
  compact?: boolean
}

export function AnimatedLogo({ className, priority = false, onDark = false, compact = false }: AnimatedLogoProps) {
  const markSize = compact ? 26 : 40

  return (
    <span
      className={cn('ai7-animated-logo', className)}
      style={{ position: 'relative', zIndex: compact ? 2 : undefined, display: 'inline-flex', alignItems: 'center', gap: compact ? 4 : 8, flex: 'none', width: 'auto', height: 'auto', overflow: 'visible', background: 'transparent', color: onDark ? '#fff' : '#294f8f' }}
    >
      <span style={{ fontSize: compact ? 16 : 27, fontWeight: 700, letterSpacing: '-.065em', lineHeight: 1 }}>AI7</span>
      <span style={{ display: 'inline-flex', width: markSize, height: markSize, alignItems: 'center' }}>
        <Image
          src={onDark ? '/brands/ai7global-dark.gif' : '/brands/ai7global-light.gif'}
          alt=""
          width={onDark ? 570 : 1425}
          height={onDark ? 558 : 1395}
          unoptimized
          priority={priority}
          aria-hidden="true"
          style={{
            position: 'static', top: 'auto', left: 'auto', display: 'block',
            width: markSize, maxWidth: 'none', height: 'auto',
            ...(onDark ? { filter: 'invert(1) brightness(10) contrast(1.2)', mixBlendMode: 'screen' as const } : {}),
          }}
        />
      </span>
    </span>
  )
}
