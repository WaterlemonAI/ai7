import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/ai7global-icon.svg"
      alt="AI7"
      width={64}
      height={64}
      priority
      className={cn('h-8 w-auto', className)}
    />
  )
}
