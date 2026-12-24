import React from 'react'
import { getTranslations } from 'next-intl/server'
import { ArrowUpRight, Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { getPortfolioData } from '@/data/portfolio'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export async function ExperienceSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'Experience' })
  const { experiences } = getPortfolioData(locale)

  return (
    <section id='experience' className='scroll-mt-24 py-16 sm:py-20'>
      <div className='mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end'>
        <div className='space-y-2'>
          <p className='text-primary font-mono text-xs font-semibold tracking-wider uppercase'>{t('eyebrow')}</p>
          <h2 className='text-foreground text-2xl font-bold tracking-tight sm:text-3xl'>{t('title')}</h2>
          <p className='text-muted-foreground max-w-2xl text-sm leading-relaxed sm:text-base'>{t('description')}</p>
        </div>

        <Button asChild variant='outline' size='sm' className='w-fit shrink-0'>
          <Link href='/resume'>
            <span>{t('viewFullCv')}</span>
            <ArrowUpRight className='size-3.5' />
          </Link>
        </Button>
      </div>

      <div className='relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-border sm:before:left-[19px]'>
        {experiences.map((exp) => (
          <div key={exp.id} className='relative pl-10 sm:pl-14'>
            <div
              aria-hidden='true'
              className='bg-background border-primary absolute top-6 left-0 flex size-8 items-center justify-center rounded-full border-2 shadow-2xs sm:size-10'
            >
              <Briefcase className='text-primary size-3.5 sm:size-4' />
            </div>

            <Card className='border-border/80 hover:border-primary/35 transition-colors'>
              <CardHeader className='pb-2'>
                <div className='flex flex-col justify-between gap-3 sm:flex-row sm:items-start'>
                  <div className='space-y-1'>
                    <div className='flex flex-wrap items-center gap-2'>
                      <h3 className='text-foreground text-lg font-bold tracking-tight sm:text-xl'>{exp.role}</h3>
                      {exp.current ? <Badge variant='default'>{t('currentBadge')}</Badge> : null}
                      <Badge variant='secondary' className='font-normal'>
                        {exp.employmentType}
                      </Badge>
                    </div>
                    <p className='text-primary text-sm font-semibold sm:text-base'>{exp.company}</p>
                    {exp.projectContext ? (
                      <p className='text-muted-foreground text-xs sm:text-sm'>{exp.projectContext}</p>
                    ) : null}
                  </div>

                  <div className='text-muted-foreground flex flex-wrap items-center gap-3 text-xs sm:flex-col sm:items-end sm:gap-1'>
                    <span className='inline-flex items-center gap-1.5 font-mono font-medium'>
                      <Calendar className='text-primary size-3.5' />
                      {exp.period}
                    </span>
                    <span className='inline-flex items-center gap-1'>
                      <MapPin className='size-3.5' />
                      {exp.location}
                    </span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className='space-y-4 pt-2'>
                <p className='text-foreground/90 text-sm leading-relaxed'>{exp.summary}</p>

                <ul className='space-y-2'>
                  {exp.achievements.map((item, idx) => (
                    <li key={idx} className='text-muted-foreground flex items-start gap-2.5 text-sm leading-relaxed'>
                      <CheckCircle2 className='text-primary mt-0.5 size-4 shrink-0' />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className='flex flex-wrap items-center justify-between gap-3 border-t pt-4'>
                  <div className='flex flex-wrap gap-1.5'>
                    {exp.techStack.map((tech) => (
                      <Badge key={tech} variant='outline' className='font-mono text-[11px]'>
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {exp.relatedProjectId ? (
                    <Link
                      href={`/${exp.relatedProjectId}`}
                      className='text-primary inline-flex items-center gap-1 text-xs font-semibold hover:underline'
                    >
                      <span>{t('viewArchitecture')}</span>
                      <ArrowUpRight className='size-3.5' />
                    </Link>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </section>
  )
}
