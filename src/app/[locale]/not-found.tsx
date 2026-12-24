'use client'

import React from 'react'
import { useTranslations } from 'next-intl'
import { ArrowLeft, FileText } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  const t = useTranslations('NotFound')

  return (
    <div className='flex min-h-[60vh] flex-col items-center justify-center gap-4 py-16 text-center'>
      <p className='text-primary font-mono text-sm font-semibold'>{t('code')}</p>
      <h1 className='text-foreground text-2xl font-bold tracking-tight sm:text-3xl'>{t('title')}</h1>
      <p className='text-muted-foreground max-w-md text-sm'>{t('description')}</p>
      <div className='mt-2 flex flex-wrap items-center justify-center gap-3'>
        <Button asChild variant='default'>
          <Link href='/'>
            <ArrowLeft className='size-4' />
            <span>{t('backHome')}</span>
          </Link>
        </Button>
        <Button asChild variant='outline'>
          <Link href='/resume'>
            <FileText className='size-4' />
            <span>{t('viewResume')}</span>
          </Link>
        </Button>
      </div>
    </div>
  )
}
