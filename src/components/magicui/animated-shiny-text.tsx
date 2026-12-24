import React from 'react'
import { cn } from '@/lib/utils'

interface AnimatedShinyTextProps extends React.ComponentProps<'span'> {
  shimmerWidth?: number
}

export function AnimatedShinyText({
  children,
  className,
  shimmerWidth = 110,
  ...props
}: AnimatedShinyTextProps) {
  return (
    <span
      style={{ '--shiny-width': `${shimmerWidth}px` } as React.CSSProperties}
      className={cn(
        'animate-shiny-text text-foreground/85 bg-gradient-to-r from-transparent via-primary via-50% to-transparent bg-[length:var(--shiny-width)_100%] bg-clip-text bg-no-repeat',
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
