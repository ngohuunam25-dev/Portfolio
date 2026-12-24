import React from 'react'
import { getTranslations } from 'next-intl/server'
import { ArrowUpRight, FileText, Github, Mail, MapPin } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { getPortfolioData } from '@/data/portfolio'
import { Separator } from '@/components/ui/separator'

export async function SiteFooter({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'Footer' })
  const tNav = await getTranslations({ locale, namespace: 'Navbar' })
  const portfolio = getPortfolioData(locale)
  const currentYear = new Date().getFullYear()
  const githubSocial = portfolio.socials.find((s) => s.id === 'github') || portfolio.socials[0]

  return (
    <footer className='no-print border-border/70 bg-muted/30 mt-20 border-t'>
      <div className='mx-auto max-w-6xl px-4 py-12 sm:px-6'>
        <div className='grid grid-cols-1 gap-8 md:grid-cols-12'>
          <div className='flex flex-col gap-3 md:col-span-5'>
            <Link href='/' className='text-foreground w-fit font-mono text-lg font-bold tracking-tight'>
              {portfolio.personal.brand}
            </Link>
            <p className='text-muted-foreground max-w-sm text-sm leading-relaxed'>
              {t('bioSummary', {
                fullName: portfolio.personal.fullName,
                role: portfolio.personal.role
              })}
            </p>
            <div className='text-muted-foreground mt-1 flex flex-wrap items-center gap-4 text-xs'>
              <span className='inline-flex items-center gap-1.5'>
                <MapPin className='text-primary size-3.5' />
                {portfolio.personal.location}
              </span>
              <a
                href={`mailto:${portfolio.personal.email}`}
                className='hover:text-foreground inline-flex items-center gap-1.5 transition-colors'
              >
                <Mail className='text-primary size-3.5' />
                {portfolio.personal.email}
              </a>
            </div>
          </div>

          <div className='flex flex-col gap-2.5 md:col-span-3'>
            <p className='text-foreground text-sm font-semibold'>{t('navHeading')}</p>
            <ul className='text-muted-foreground flex flex-col gap-2 text-sm'>
              {portfolio.navigation.homeAnchors.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className='hover:text-foreground transition-colors'>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href='/resume'
                  className='text-primary inline-flex items-center gap-1.5 font-medium hover:underline'
                >
                  <FileText className='size-3.5' />
                  {t('resumeLink')}
                </Link>
              </li>
            </ul>
          </div>

          <div className='flex flex-col gap-2.5 md:col-span-4'>
            <p className='text-foreground text-sm font-semibold'>{t('featuredProjectsHeading')}</p>
            <ul className='text-muted-foreground flex flex-col gap-2 text-sm'>
              {portfolio.projects.slice(0, 4).map((project) => (
                <li key={project.id}>
                  <Link
                    href={`/${project.id}`}
                    className='hover:text-foreground group inline-flex items-center gap-1 transition-colors'
                  >
                    <span>{project.shortTitle}</span>
                    <ArrowUpRight className='size-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className='my-8' />

        <div className='text-muted-foreground flex flex-col items-start justify-between gap-4 text-xs sm:flex-row sm:items-center'>
          <p>
            {t('copyright', {
              year: currentYear,
              fullName: portfolio.personal.fullName,
              displayName: portfolio.personal.displayName
            })}
          </p>
          <div className='flex items-center gap-4'>
            <a
              href={githubSocial.url}
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-foreground inline-flex items-center gap-1.5 transition-colors'
            >
              <Github className='size-3.5' />
              <span>{t('githubLabel')}</span>
            </a>
            <a
              href={portfolio.personal.cvPdfPath}
              download={tNav('cvDownloadFileName')}
              className='hover:text-foreground transition-colors'
            >
              {t('downloadPdfLabel')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
