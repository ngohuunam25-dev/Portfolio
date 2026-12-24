'use client'

import React from 'react'
import Image from 'next/image'
import { useLocale } from 'next-intl'
import { MapPin, Sparkles, Terminal } from 'lucide-react'
import { getPortfolioData } from '@/data/portfolio'
import { Badge } from '@/components/ui/badge'

export function HeroProfileStaticCard() {
  const locale = useLocale()
  const { personal } = getPortfolioData(locale)

  return (
    <div className='bg-card border-border/80 relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border p-5 shadow-sm sm:p-6'>
      <div className='mb-4 flex items-center justify-between gap-2'>
        <div className='inline-flex items-center gap-2 text-xs font-medium'>
          <span className='size-2 rounded-full bg-emerald-500' />
          <span className='text-muted-foreground'>{personal.availability}</span>
        </div>
        <Badge variant='secondary' className='font-mono text-[11px]'>
          <MapPin className='size-3' />
          {personal.location}
        </Badge>
      </div>

      <div className='bg-muted/60 border-border/60 relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl border'>
        <Image
          src={personal.avatar}
          alt={personal.fullName}
          fill
          priority
          sizes='(max-width: 768px) 90vw, 420px'
          className='object-cover object-top'
        />
      </div>

      <div className='bg-background/95 border-border/80 mt-4 rounded-2xl border p-3.5 font-mono text-xs shadow-2xs'>
        <div className='text-muted-foreground mb-2 flex items-center justify-between border-b pb-1.5 text-[11px]'>
          <span className='inline-flex items-center gap-1.5'>
            <Terminal className='text-primary size-3.5' />
            {personal.codeCard.fileName}
          </span>
          <Sparkles className='text-primary size-3.5' />
        </div>
        <div className='space-y-1 leading-relaxed'>
          {personal.codeCard.lines.map((line) => (
            <div key={line.key} className='flex flex-wrap items-baseline gap-1.5'>
              <span className='text-muted-foreground'>{line.key}:</span>
              <span className='text-primary font-medium'>{line.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
