import React from 'react'
import { cn } from '@/lib/utils'

interface BentoGridProps extends React.ComponentProps<'div'> {
  children: React.ReactNode
}

export function BentoGrid({ children, className, ...props }: BentoGridProps) {
  return (
    <div
      className={cn('grid w-full auto-rows-auto grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3', className)}
      {...props}
    >
      {children}
    </div>
  )
}

interface BentoCardProps extends React.ComponentProps<'div'> {
  title: string
  subtitle?: string
  description: string
  icon?: React.ReactNode
  headerSlot?: React.ReactNode
  footerSlot?: React.ReactNode
  children?: React.ReactNode
}

export function BentoCard({
  title,
  subtitle,
  description,
  icon,
  headerSlot,
  footerSlot,
  children,
  className,
  ...props
}: BentoCardProps) {
  return (
    <div
      className={cn(
        'group bg-card text-card-foreground relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-colors duration-300 hover:border-primary/35',
        className
      )}
      {...props}
    >
      <div className='relative z-10 flex flex-col gap-4'>
        <div className='flex items-start justify-between gap-3'>
          <div className='flex items-center gap-3'>
            {icon ? (
              <div className='bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 transition-transform duration-300 group-hover:scale-105'>
                {icon}
              </div>
            ) : null}
            <div>
              {subtitle ? <p className='text-muted-foreground text-xs font-medium'>{subtitle}</p> : null}
              <h3 className='text-foreground text-lg font-semibold tracking-tight'>{title}</h3>
            </div>
          </div>
          {headerSlot}
        </div>

        <p className='text-muted-foreground text-sm leading-relaxed'>{description}</p>

        {children}
      </div>

      {footerSlot ? <div className='relative z-10 mt-5 border-t pt-4'>{footerSlot}</div> : null}
    </div>
  )
}
