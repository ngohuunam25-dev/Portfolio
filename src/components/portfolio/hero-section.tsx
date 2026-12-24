import React from 'react'
import { getTranslations } from 'next-intl/server'
import { ArrowRight, Download, FileText, Github, Layers } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { getPortfolioData } from '@/data/portfolio'
import { Button } from '@/components/ui/button'
import { AnimatedShinyText } from '@/components/magicui/animated-shiny-text'
import { Hero3DCardLoader } from '@/components/portfolio/hero-3d-card-loader'

export async function HeroSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'Hero' })
  const tNav = await getTranslations({ locale, namespace: 'Navbar' })
  const { personal, stats, socials } = getPortfolioData(locale)
  const githubUrl = socials.find((s) => s.id === 'github')?.url || socials[0].url

  return (
    <section id='hero' className='scroll-mt-24 pt-6 pb-16 sm:pt-12 sm:pb-24'>
      <div className='grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12'>
        <div className='flex flex-col gap-6 lg:col-span-7'>
          <div className='border-border/80 bg-muted/50 inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium'>
            <Layers className='text-primary size-3.5' />
            <AnimatedShinyText className='font-medium'>
              {t('roleStackBadge', { role: personal.role })}
            </AnimatedShinyText>
          </div>

          <div className='space-y-4'>
            <p className='text-primary font-mono text-sm font-semibold tracking-wide'>
              {t('greeting', { fullName: personal.fullName, displayName: personal.displayName })}
            </p>
            <h1 className='text-foreground text-3xl leading-[1.15] font-extrabold tracking-tight sm:text-5xl lg:text-[3.25rem]'>
              {personal.headline}
            </h1>
            <p className='text-muted-foreground max-w-2xl text-base leading-relaxed sm:text-lg'>
              {personal.shortBio}
            </p>
          </div>

          <div className='flex flex-wrap items-center gap-3 pt-1'>
            <Button asChild size='lg' className='min-h-11 rounded-xl'>
              <Link href='/#projects'>
                <span>{t('primaryCta')}</span>
                <ArrowRight className='size-4' />
              </Link>
            </Button>

            <Button asChild variant='outline' size='lg' className='min-h-11 rounded-xl'>
              <Link href='/resume'>
                <FileText className='size-4' />
                <span>{t('secondaryCta')}</span>
              </Link>
            </Button>

            <Button asChild variant='ghost' size='md' className='min-h-11 rounded-xl'>
              <a href={personal.cvPdfPath} download={tNav('cvDownloadFileName')}>
                <Download className='size-4' />
                <span>{t('downloadPdfCta')}</span>
              </a>
            </Button>

            <Button asChild variant='ghost' size='icon' className='size-11 rounded-xl' aria-label={t('githubAria')}>
              <a href={githubUrl} target='_blank' rel='noopener noreferrer'>
                <Github className='size-5' />
              </a>
            </Button>
          </div>

          <div className='border-border/70 mt-2 grid grid-cols-2 gap-4 border-t pt-6 sm:grid-cols-4'>
            {stats.map((stat) => (
              <div key={stat.label} className='space-y-1'>
                <p className='text-foreground font-mono text-2xl font-bold tracking-tight sm:text-3xl'>{stat.value}</p>
                <p className='text-muted-foreground text-xs leading-snug'>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className='lg:col-span-5'>
          <Hero3DCardLoader />
        </div>
      </div>
    </section>
  )
}
