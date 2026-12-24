'use client'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from '@/components/ui/sheet'
import { getPortfolioData } from '@/data/portfolio'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import { cn } from '@/lib/utils'
import { Download, FileText, Github, Languages, Menu, Moon, Sun } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import React, { useEffect, useState } from 'react'

export function SiteNavbar() {
  const locale = useLocale()
  const t = useTranslations('Navbar')
  const tCommon = useTranslations('Common')
  const portfolio = getPortfolioData(locale)

  const pathname = usePathname() || '/'
  const router = useRouter()
  const isHome = pathname === '/'
  const isResume = pathname === '/resume'

  const [activeSection, setActiveSection] = useState<string>('hero')
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isHome) return

    const sectionIds = portfolio.navigation.homeAnchors.map((item) => item.id)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6]
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [isHome, portfolio.navigation.homeAnchors])

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (!isHome) return
    const target = document.getElementById(sectionId)
    if (target) {
      e.preventDefault()
      setActiveSection(sectionId)
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', `#${sectionId}`)
    }
  }

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  const toggleLocale = () => {
    const nextLocale = locale === 'vi' ? 'en' : 'vi'
    router.replace(pathname, { locale: nextLocale })
  }

  return (
    <header className='no-print sticky top-0 z-40 w-full px-3 pt-3 sm:px-6'>
      <div
        className={cn(
          'mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-2xl border px-3.5 transition-all duration-200 sm:px-5',
          scrolled
            ? 'bg-background/88 border-border/90 shadow-sm backdrop-blur-md'
            : 'bg-background/70 border-border/60 backdrop-blur-sm'
        )}
      >
        <Link
          href='/'
          className='text-foreground hover:text-primary flex items-center gap-2 font-mono text-sm font-bold tracking-tight transition-colors sm:text-base'
        >
          <span className='bg-primary size-2 rounded-full' aria-hidden='true' />
          <span>{portfolio.personal.brand}</span>
        </Link>

        <nav aria-label={t('mainNavAria')} className='hidden items-center gap-1 md:flex'>
          {portfolio.navigation.homeAnchors.map((item) => {
            const active = isHome && activeSection === item.id
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.id)}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-primary/12 text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/70'
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className='flex items-center gap-1.5 sm:gap-2'>
          <Button
            asChild
            variant={isResume ? 'default' : 'outline'}
            size='sm'
            className='hidden h-9 rounded-lg sm:inline-flex'
          >
            <Link href={`${locale}/resume`}>
              <FileText className='size-3.5' />
              <span>{t('resumeBtn')}</span>
            </Link>
          </Button>

          <Button
            type='button'
            variant='ghost'
            size='sm'
            onClick={toggleLocale}
            aria-label={tCommon('switchLanguage')}
            className='h-9 gap-1 rounded-lg px-2.5 font-mono text-xs font-semibold'
          >
            <Languages className='size-3.5' />
            <span>{locale === 'vi' ? tCommon('vi') : tCommon('en')}</span>
          </Button>

          <Button
            type='button'
            variant='ghost'
            size='icon'
            onClick={toggleTheme}
            aria-label={t('themeToggleAria')}
            className='size-9 rounded-lg'
          >
            {mounted ? (
              resolvedTheme === 'dark' ? (
                <Sun className='size-4' />
              ) : (
                <Moon className='size-4' />
              )
            ) : (
              <span className='size-4' />
            )}
          </Button>

          <div className='md:hidden'>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant='outline' size='icon' className='size-9 rounded-lg' aria-label={t('openMenuAria')}>
                  <Menu className='size-4' />
                </Button>
              </SheetTrigger>
              <SheetContent side='right' closeAriaLabel={t('closeMenuAria')} className='flex flex-col justify-between'>
                <div>
                  <SheetHeader className='border-b pb-4 text-left'>
                    <SheetTitle className='font-mono text-base'>{portfolio.personal.brand}</SheetTitle>
                    <SheetDescription>
                      {portfolio.personal.fullName} · {portfolio.personal.role}
                    </SheetDescription>
                  </SheetHeader>

                  <nav aria-label={t('mobileNavAria')} className='mt-5 flex flex-col gap-1.5'>
                    {portfolio.navigation.homeAnchors.map((item) => {
                      const active = isHome && activeSection === item.id
                      return (
                        <SheetClose asChild key={item.id}>
                          <Link
                            href={item.href}
                            onClick={(e) => handleAnchorClick(e, item.id)}
                            className={cn(
                              'flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium transition-colors',
                              active
                                ? 'bg-primary/12 text-primary'
                                : 'text-foreground/85 hover:bg-accent hover:text-foreground'
                            )}
                          >
                            {item.label}
                          </Link>
                        </SheetClose>
                      )
                    })}

                    <div className='my-2 border-t' />

                    <SheetClose asChild>
                      <Link
                        href='/resume'
                        className={cn(
                          'flex min-h-11 items-center gap-2 rounded-xl px-3.5 text-sm font-semibold transition-colors',
                          isResume ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
                        )}
                      >
                        <FileText className='size-4' />
                        <span>{t('mobileResumeLink')}</span>
                      </Link>
                    </SheetClose>
                  </nav>
                </div>

                <div className='flex flex-col gap-2.5 border-t pt-4'>
                  <Button asChild variant='default' className='h-11 w-full'>
                    <a href={portfolio.personal.cvPdfPath} download={t('cvDownloadFileName')}>
                      <Download className='size-4' />
                      <span>{t('downloadCvBtn')}</span>
                    </a>
                  </Button>
                  <Button asChild variant='outline' className='h-11 w-full'>
                    <a href={portfolio.socials[0].url} target='_blank' rel='noopener noreferrer'>
                      <Github className='size-4' />
                      <span>{t('githubBtn', { handle: portfolio.socials[0].handle })}</span>
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
