'use client'

import React from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowLeft, Download, Printer } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { getPortfolioData } from '@/data/portfolio'

export function ResumeToolbar() {
  const locale = useLocale()
  const t = useTranslations('Resume')
  const tNav = useTranslations('Navbar')
  const { personal } = getPortfolioData(locale)

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print()
    }
  }

  return (
    <div className='no-print mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center'>
      <Button asChild variant='outline' size='sm' className='min-h-10 w-fit'>
        <Link href='/'>
          <ArrowLeft className='size-4' />
          <span>{t('backHome')}</span>
        </Link>
      </Button>

      <div className='flex flex-wrap items-center gap-2.5'>
        <Button type='button' variant='outline' size='sm' onClick={handlePrint} className='min-h-10'>
          <Printer className='size-4' />
          <span>{t('printPdf')}</span>
        </Button>

        <Button asChild variant='default' size='sm' className='min-h-10'>
          <a href={personal.cvPdfPath} download={tNav('cvDownloadFileName')}>
            <Download className='size-4' />
            <span>{t('downloadOriginalPdf')}</span>
          </a>
        </Button>
      </div>
    </div>
  )
}
