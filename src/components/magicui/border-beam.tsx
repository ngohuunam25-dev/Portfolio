import React from 'react'
import { cn } from '@/lib/utils'

interface BorderBeamProps {
  className?: string
  duration?: number
  colorFrom?: string
  colorTo?: string
}

/**
 * Magic UI inspired lightweight CSS BorderBeam.
 * Pure CSS mask + conic-gradient spin, zero JS runtime overhead, respects prefers-reduced-motion.
 */
export function BorderBeam({
  className,
  duration = 12,
  colorFrom = '#3b82f6',
  colorTo = '#06b6d4'
}: BorderBeamProps) {
  return (
    <div
      aria-hidden='true'
      style={
        {
          '--beam-duration': `${duration}s`,
          '--color-from': colorFrom,
          '--color-to': colorTo
        } as React.CSSProperties
      }
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] p-[1.5px] opacity-75 [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]',
        className
      )}
    >
      <div
        className='animate-border-beam absolute -inset-[100%] opacity-60'
        style={{
          background: `conic-gradient(from 0deg, transparent 0 300deg, var(--color-from) 330deg, var(--color-to) 360deg)`
        }}
      />
    </div>
  )
}
