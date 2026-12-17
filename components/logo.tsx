import { AnimatedLogo } from './animated-logo'

export function Logo({ className }: { className?: string }) {
  return <AnimatedLogo className={className} priority />
}
