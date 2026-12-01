import Image from 'next/image'
import { cn } from '@/lib/utils'

export function AnimatedLogo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span className={cn('ai7-animated-logo', className)} style={{ position: 'relative', display: 'inline-block', width: 158, height: 38, flex: 'none', overflow: 'hidden', borderRadius: 3, background: '#fff' }}>
      <picture style={{ display: 'block' }}>
        <source media="(prefers-reduced-motion: reduce)" srcSet="/brands/ai7-still.png" />
        <Image
          src="/brands/ai7-animated.gif"
          alt="AI7"
          width={1620}
          height={964}
          unoptimized
          priority={priority}
          style={{ position: 'absolute', top: -39, left: -32, width: 188, maxWidth: 'none', height: 'auto' }}
        />
      </picture>
    </span>
  )
}
