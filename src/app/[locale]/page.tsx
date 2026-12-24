import React from 'react'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { HeroSection } from '@/components/portfolio/hero-section'
import { ExperienceSection } from '@/components/portfolio/experience-section'
import { ProjectsSection } from '@/components/portfolio/projects-section'
import { SkillsBentoSection } from '@/components/portfolio/skills-bento-section'
import { ContactSection } from '@/components/portfolio/contact-section'
import { Separator } from '@/components/ui/separator'
import { HomeJsonLd } from '@/components/seo/json-ld'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div className='flex flex-col'>
      <HomeJsonLd locale={locale} />
      <HeroSection locale={locale} />
      <Separator />
      <ExperienceSection locale={locale} />
      <Separator />
      <ProjectsSection locale={locale} />
      <Separator />
      <SkillsBentoSection locale={locale} />
      <Separator />
      <ContactSection />
    </div>
  )
}
