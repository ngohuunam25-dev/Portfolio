import React from 'react'
import { cn } from '@/lib/utils'

interface MarqueeProps extends React.ComponentProps<'div'> {
  pauseOnHover?: boolean
  repeat?: number
  durationSeconds?: number
}

export function Marquee({
  className,
  pauseOnHover = true,
  children,
  repeat = 2,
  durationSeconds = 30,
  ...props
}: MarqueeProps) {
  return (
    <div
      style={{ '--duration': `${durationSeconds}s`, '--gap': '0.75rem' } as React.CSSProperties}
      className={cn('group flex overflow-hidden p-1 [gap:var(--gap)]', className)}
      {...props}
    >
      {Array.from({ length: repeat }).map((_, idx) => (
        <div
          key={idx}
          aria-hidden={idx > 0 ? 'true' : undefined}
          className={cn(
            'animate-marquee flex shrink-0 items-center justify-around [gap:var(--gap)]',
            pauseOnHover && 'group-hover:[animation-play-state:paused]'
          )}
        >
          {children}
        </div>
      ))}
    </div>
  )
}
