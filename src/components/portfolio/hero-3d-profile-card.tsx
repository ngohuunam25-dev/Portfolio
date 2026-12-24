'use client'

import React from 'react'
import Image from 'next/image'
import { useLocale } from 'next-intl'
import { MapPin, Sparkles, Terminal } from 'lucide-react'
import { getPortfolioData } from '@/data/portfolio'
import { Badge } from '@/components/ui/badge'
import { CardBody, CardContainer, CardItem } from '@/components/aceternity/3d-card'

export default function Hero3DProfileCard() {
  const locale = useLocale()
  const { personal } = getPortfolioData(locale)

  return (
    <CardContainer containerClassName='w-full py-1' className='w-full max-w-md'>
      <CardBody className='bg-card border-border/85 hover:border-primary/40 relative mx-auto w-full rounded-3xl border p-5 shadow-sm transition-colors sm:p-6'>
        <CardItem translateZ={28} className='mb-4 flex w-full items-center justify-between gap-2'>
          <div className='inline-flex items-center gap-2 text-xs font-medium'>
            <span className='relative flex size-2'>
              <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden' />
              <span className='relative inline-flex size-2 rounded-full bg-emerald-500' />
            </span>
            <span className='text-muted-foreground'>{personal.availability}</span>
          </div>
          <Badge variant='secondary' className='font-mono text-[11px]'>
            <MapPin className='size-3' />
            {personal.location}
          </Badge>
        </CardItem>

        <CardItem
          translateZ={48}
          className='bg-muted/60 border-border/60 relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl border'
        >
          <Image
            src={personal.avatar}
            alt={personal.fullName}
            fill
            priority
            sizes='(max-width: 768px) 90vw, 420px'
            className='object-cover object-top'
          />
        </CardItem>

        <CardItem
          translateZ={64}
          className='bg-background/95 border-border/85 mt-4 w-full rounded-2xl border p-3.5 font-mono text-xs shadow-xs'
        >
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
        </CardItem>
      </CardBody>
    </CardContainer>
  )
}
