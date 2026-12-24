import React from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Calendar, ExternalLink, Github, Globe, GraduationCap, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { getPortfolioData } from '@/data/portfolio'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ResumeToolbar } from '@/components/portfolio/resume-toolbar'
import { buildResumeMetadata } from '@/lib/seo'
import { ResumeJsonLd } from '@/components/seo/json-ld'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return buildResumeMetadata(locale)
}

export default async function ResumePage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'Resume' })
  const { personal, socials, experiences, projects, skillBento, education, activities, languages, interests } =
    getPortfolioData(locale)
  const githubUrl = socials.find((s) => s.id === 'github')?.url || socials[0].url

  return (
    <div className='mx-auto max-w-4xl py-8 sm:py-12'>
      <ResumeJsonLd locale={locale} />
      <ResumeToolbar />

      <Card className='print-sheet border-border/85 overflow-hidden shadow-sm'>
        <CardContent className='space-y-8 p-6 sm:p-10'>
          <header className='print-avoid-break flex flex-col justify-between gap-6 sm:flex-row sm:items-center'>
            <div className='flex items-start gap-4 sm:items-center'>
              <div className='border-border/80 relative hidden size-20 shrink-0 overflow-hidden rounded-2xl border sm:block'>
                <Image
                  src={personal.avatar}
                  alt={personal.fullName}
                  fill
                  sizes='80px'
                  className='object-cover object-top'
                />
              </div>
              <div className='space-y-1.5'>
                <h1 className='text-foreground text-2xl font-extrabold tracking-tight uppercase sm:text-3xl'>
                  {personal.fullName}
                </h1>
                <p className='text-primary text-base font-semibold sm:text-lg'>
                  {t('roleSubtitle', { role: personal.role })}
                </p>
                <p className='print-muted text-muted-foreground text-xs'>
                  {t('birthAndLocation', { birthDate: personal.birthDate, location: personal.location })}
                </p>
              </div>
            </div>

            <div className='print-muted text-muted-foreground grid grid-cols-1 gap-1.5 text-xs sm:text-right'>
              <a
                href={`tel:${personal.phoneHref}`}
                className='hover:text-foreground inline-flex items-center gap-1.5 sm:justify-end'
              >
                <Phone className='text-primary size-3.5 shrink-0' />
                <span>{personal.phone}</span>
              </a>
              <a
                href={`mailto:${personal.email}`}
                className='hover:text-foreground inline-flex items-center gap-1.5 sm:justify-end'
              >
                <Mail className='text-primary size-3.5 shrink-0' />
                <span>{personal.email}</span>
              </a>
              <a
                href={githubUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='hover:text-foreground inline-flex items-center gap-1.5 sm:justify-end'
              >
                <Github className='text-primary size-3.5 shrink-0' />
                <span>{t('githubDisplay')}</span>
              </a>
              {personal.website ? (
                <a
                  href={personal.website}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='hover:text-foreground inline-flex items-center gap-1.5 sm:justify-end'
                >
                  <Globe className='text-primary size-3.5 shrink-0' />
                  <span>{personal.website.replace(/^https?:\/\//, '')}</span>
                </a>
              ) : null}
              <span className='inline-flex items-center gap-1.5 sm:justify-end'>
                <MapPin className='text-primary size-3.5 shrink-0' />
                <span>{personal.location}</span>
              </span>
            </div>
          </header>

          <Separator />

          <section className='print-avoid-break space-y-2'>
            <h2 className='text-foreground text-sm font-bold tracking-wider uppercase'>{t('summaryHeading')}</h2>
            <p className='text-foreground/90 text-sm leading-relaxed'>{personal.shortBio}</p>
          </section>

          <Separator />

          <section className='print-avoid-break space-y-3'>
            <h2 className='text-foreground text-sm font-bold tracking-wider uppercase'>{t('skillsHeading')}</h2>
            <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
              {skillBento.map((group) => (
                <div key={group.id} className='border-border/70 rounded-xl border p-3.5'>
                  <h3 className='text-foreground mb-2 text-xs font-bold uppercase'>{group.title}</h3>
                  <div className='flex flex-wrap gap-1.5'>
                    {group.skills.map((skill) => (
                      <Badge key={skill.name} variant='secondary' className='print-badge font-mono text-[11px]'>
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Separator />

          <section className='space-y-5'>
            <h2 className='text-foreground text-sm font-bold tracking-wider uppercase'>{t('experienceHeading')}</h2>

            <div className='space-y-6'>
              {experiences.map((exp) => (
                <article key={exp.id} className='print-avoid-break space-y-2'>
                  <div className='flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline'>
                    <div>
                      <h3 className='text-foreground text-base font-bold'>
                        {exp.role} — <span className='text-primary'>{exp.company}</span>
                      </h3>
                      {exp.projectContext ? (
                        <p className='print-muted text-muted-foreground text-xs font-medium'>{exp.projectContext}</p>
                      ) : null}
                    </div>
                    <span className='print-muted text-muted-foreground shrink-0 font-mono text-xs font-semibold'>
                      {exp.period}
                    </span>
                  </div>

                  <ul className='list-disc space-y-1.5 pl-5 text-sm leading-relaxed'>
                    {exp.achievements.map((item, idx) => (
                      <li key={idx} className='text-foreground/90'>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className='flex flex-wrap items-center gap-1.5 pt-1'>
                    <span className='print-muted text-muted-foreground text-xs font-medium'>{t('techLabel')}</span>
                    {exp.techStack.map((tech) => (
                      <Badge key={tech} variant='outline' className='print-badge font-mono text-[10px]'>
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <Separator />

          <section className='space-y-4'>
            <h2 className='text-foreground text-sm font-bold tracking-wider uppercase'>
              {t('projectsHeading', { count: projects.length })}
            </h2>

            <div className='grid grid-cols-1 gap-3.5'>
              {projects.map((proj) => (
                <div key={proj.id} className='print-avoid-break border-border/75 rounded-xl border p-4'>
                  <div className='flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline'>
                    <div className='flex flex-wrap items-center gap-2'>
                      <Link href={`/${proj.id}`} className='text-foreground hover:text-primary text-sm font-bold'>
                        {proj.shortTitle}
                      </Link>
                      <span className='print-muted text-muted-foreground text-xs'>
                        {t('teamAndRole', { teamSize: proj.teamSize, role: proj.role })}
                      </span>
                    </div>
                    <span className='print-muted text-muted-foreground font-mono text-xs'>{proj.period}</span>
                  </div>

                  <p className='text-foreground/85 mt-1.5 text-xs leading-relaxed'>{proj.tagline}</p>
                  <p className='print-muted text-muted-foreground mt-1 font-mono text-[11px]'>
                    {t('archHighlight', { badge: proj.architecture.badge })}
                  </p>

                  {(proj.links.live || proj.links.repo) && (
                    <div className='mt-2 flex flex-wrap items-center gap-4 text-xs'>
                      {proj.links.live ? (
                        <a
                          href={proj.links.live}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='text-primary inline-flex items-center gap-1 font-medium hover:underline'
                        >
                          <ExternalLink className='size-3' />
                          <span>{proj.links.live}</span>
                        </a>
                      ) : null}
                      {proj.links.repo ? (
                        <a
                          href={proj.links.repo}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='text-primary inline-flex items-center gap-1 font-medium hover:underline'
                        >
                          <ExternalLink className='size-3' />
                          <span>{proj.links.repo}</span>
                        </a>
                      ) : null}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <Separator />

          <section className='print-avoid-break grid grid-cols-1 gap-6 md:grid-cols-2'>
            <div className='space-y-3'>
              <h2 className='text-foreground flex items-center gap-1.5 text-sm font-bold tracking-wider uppercase'>
                <GraduationCap className='text-primary size-4' />
                <span>{t('educationHeading')}</span>
              </h2>
              {education.map((edu) => (
                <div key={edu.institution} className='space-y-1.5'>
                  <div className='flex items-baseline justify-between gap-2'>
                    <h3 className='text-foreground text-sm font-bold'>{edu.institution}</h3>
                    <span className='print-muted text-muted-foreground font-mono text-xs'>{edu.period}</span>
                  </div>
                  <p className='text-primary text-xs font-semibold'>{edu.major}</p>
                  <p className='print-muted text-muted-foreground text-xs'>{t('gpaLabel', { gpa: edu.gpa })}</p>
                  <ul className='list-disc space-y-1 pl-4 text-xs leading-relaxed'>
                    {edu.highlights.map((hl, i) => (
                      <li key={i} className='text-foreground/85'>
                        {hl}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className='space-y-4'>
              <div className='space-y-2'>
                <h2 className='text-foreground text-sm font-bold tracking-wider uppercase'>{t('languagesHeading')}</h2>
                <ul className='space-y-1 text-xs'>
                  {languages.map((lang) => (
                    <li key={lang.name}>
                      <span className='font-semibold'>{lang.name}: </span>
                      <span className='print-muted text-muted-foreground'>{lang.proficiency}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className='space-y-2'>
                <h2 className='text-foreground text-sm font-bold tracking-wider uppercase'>{t('activitiesHeading')}</h2>
                {activities.map((act) => (
                  <div key={act.title} className='space-y-0.5 text-xs'>
                    <div className='flex items-center justify-between gap-2 font-semibold'>
                      <span>{act.title}</span>
                      <span className='print-muted text-muted-foreground inline-flex items-center gap-1 font-mono text-[11px]'>
                        <Calendar className='size-3' />
                        {act.period}
                      </span>
                    </div>
                    <p className='print-muted text-muted-foreground leading-relaxed'>{act.description}</p>
                  </div>
                ))}
                <p className='text-xs'>
                  <span className='font-semibold'>{t('interestsLabel')} </span>
                  <span className='print-muted text-muted-foreground'>{interests.join(' · ')}</span>
                </p>
              </div>
            </div>
          </section>
        </CardContent>
      </Card>
    </div>
  )
}
