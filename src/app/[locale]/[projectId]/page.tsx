import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
  Users
} from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { getAdjacentProjects, getPortfolioData, getProjectById } from '@/data/portfolio'
import { routing } from '@/i18n/routing'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { ProjectVisualPreview } from '@/components/portfolio/project-visual-preview'

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getPortfolioData(locale).projects.map((project) => ({
      locale,
      projectId: project.id
    }))
  )
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; projectId: string }>
}): Promise<Metadata> {
  const { locale, projectId } = await params
  const t = await getTranslations({ locale, namespace: 'ProjectDetail' })
  const project = getProjectById(projectId, locale)

  if (!project) {
    return {
      title: t('notFoundMetaTitle')
    }
  }

  return {
    title: t('metaTitle', { shortTitle: project.shortTitle }),
    description: project.tagline
  }
}

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ locale: string; projectId: string }>
}) {
  const { locale, projectId } = await params
  const t = await getTranslations({ locale, namespace: 'ProjectDetail' })
  const project = getProjectById(projectId, locale)

  if (!project) {
    notFound()
  }

  const { prev, next } = getAdjacentProjects(project.id, locale)

  return (
    <article className='py-8 sm:py-12'>
      <div className='mb-8 flex flex-wrap items-center justify-between gap-3'>
        <Button asChild variant='outline' size='sm' className='min-h-10'>
          <Link href='/#projects'>
            <ArrowLeft className='size-4' />
            <span>{t('backToList')}</span>
          </Link>
        </Button>

        <div className='flex flex-wrap items-center gap-2'>
          {project.links.live ? (
            <Button asChild variant='default' size='sm' className='min-h-10'>
              <a href={project.links.live} target='_blank' rel='noopener noreferrer'>
                <ExternalLink className='size-4' />
                <span>{t('liveWebsiteBtn')}</span>
              </a>
            </Button>
          ) : null}
          {project.links.repo ? (
            <Button asChild variant='outline' size='sm' className='min-h-10'>
              <a href={project.links.repo} target='_blank' rel='noopener noreferrer'>
                <GitBranch className='size-4' />
                <span>{project.links.repoLabel || t('defaultRepoLabel')}</span>
              </a>
            </Button>
          ) : null}
        </div>
      </div>

      <header className='space-y-6'>
        <div className='flex flex-wrap items-center gap-2'>
          <Badge variant='default'>{project.category}</Badge>
          <Badge variant='secondary'>{project.status}</Badge>
          <Badge variant='outline' className='font-mono'>
            {project.architecture.badge}
          </Badge>
        </div>

        <div className='space-y-3'>
          <h1 className='text-foreground text-2xl leading-tight font-extrabold tracking-tight sm:text-4xl'>
            {project.title}
          </h1>
          <p className='text-muted-foreground max-w-3xl text-base leading-relaxed sm:text-lg'>{project.overview}</p>
        </div>

        <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
          <div className='bg-card border-border/80 rounded-xl border p-3.5'>
            <div className='text-muted-foreground mb-1 flex items-center gap-1.5 text-xs'>
              <Building2 className='text-primary size-3.5' />
              <span>{t('clientLabel')}</span>
            </div>
            <p className='text-foreground text-sm font-semibold'>{project.clientOrOrg}</p>
          </div>

          <div className='bg-card border-border/80 rounded-xl border p-3.5'>
            <div className='text-muted-foreground mb-1 flex items-center gap-1.5 text-xs'>
              <Calendar className='text-primary size-3.5' />
              <span>{t('periodLabel')}</span>
            </div>
            <p className='text-foreground font-mono text-sm font-semibold'>{project.period}</p>
          </div>

          <div className='bg-card border-border/80 rounded-xl border p-3.5'>
            <div className='text-muted-foreground mb-1 flex items-center gap-1.5 text-xs'>
              <Users className='text-primary size-3.5' />
              <span>{t('teamSizeLabel')}</span>
            </div>
            <p className='text-foreground text-sm font-semibold'>
              {t('teamMembersCount', { count: project.teamSize })}
            </p>
          </div>

          <div className='bg-card border-border/80 rounded-xl border p-3.5'>
            <div className='text-muted-foreground mb-1 flex items-center gap-1.5 text-xs'>
              <Layers className='text-primary size-3.5' />
              <span>{t('roleLabel')}</span>
            </div>
            <p className='text-foreground text-xs leading-snug font-semibold sm:text-sm'>{project.role}</p>
          </div>
        </div>

        <div className='pt-2'>
          <ProjectVisualPreview project={project} locale={locale} size='detail' />
          {project.screens[0]?.caption ? (
            <p className='text-muted-foreground mt-2.5 text-center text-xs'>{project.screens[0].caption}</p>
          ) : null}
        </div>
      </header>

      <Separator className='my-12' />

      <section className='space-y-6'>
        <div className='space-y-1'>
          <p className='text-primary font-mono text-xs font-semibold tracking-wider uppercase'>
            {t('contextEyebrow')}
          </p>
          <h2 className='text-foreground text-xl font-bold tracking-tight sm:text-2xl'>
            {t('problemSolutionHeading')}
          </h2>
        </div>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
          <Card className='border-border/85'>
            <CardHeader className='pb-2'>
              <CardTitle className='flex items-center gap-2 text-base'>
                <AlertTriangle className='size-4 text-amber-500' />
                <span>{t('problemCardTitle')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-muted-foreground text-sm leading-relaxed'>{project.problemStatement}</p>
            </CardContent>
          </Card>

          <Card className='border-primary/30 bg-primary/[0.03]'>
            <CardHeader className='pb-2'>
              <CardTitle className='flex items-center gap-2 text-base'>
                <Lightbulb className='text-primary size-4' />
                <span>{t('solutionCardTitle')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-foreground/90 text-sm leading-relaxed'>{project.solutionOverview}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className='my-12' />

      <section className='space-y-6'>
        <div className='space-y-2'>
          <p className='text-primary font-mono text-xs font-semibold tracking-wider uppercase'>{t('archEyebrow')}</p>
          <h2 className='text-foreground text-xl font-bold tracking-tight sm:text-2xl'>{t('archHeading')}</h2>
          <p className='text-muted-foreground max-w-3xl text-sm leading-relaxed'>{project.architecture.summary}</p>
        </div>

        <div className='bg-muted/35 border-border/85 rounded-2xl border p-4 sm:p-6'>
          <div className='mb-5 flex flex-wrap items-center justify-between gap-2'>
            <div className='text-foreground flex items-center gap-2 font-mono text-xs font-semibold'>
              <Cpu className='text-primary size-4' />
              <span>{t('layersDiagramTitle', { count: project.architecture.nodes.length })}</span>
            </div>
            <Badge variant='secondary' className='font-mono text-[11px]'>
              {project.architecture.badge}
            </Badge>
          </div>

          <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
            {project.architecture.nodes.map((node, idx) => (
              <div key={node.id} className='relative flex flex-col'>
                <div className='bg-card border-border/85 hover:border-primary/45 flex h-full flex-col justify-between rounded-xl border p-4 shadow-2xs transition-colors'>
                  <div className='space-y-2.5'>
                    <div className='flex items-center justify-between gap-2'>
                      <span className='text-primary font-mono text-[11px] font-semibold uppercase'>{node.layer}</span>
                      <span className='bg-primary/10 text-primary flex size-6 items-center justify-center rounded-md font-mono text-xs font-bold'>
                        {idx + 1}
                      </span>
                    </div>
                    <h3 className='text-foreground text-sm leading-snug font-bold'>{node.title}</h3>
                    <p className='text-muted-foreground text-xs leading-relaxed'>{node.description}</p>
                  </div>

                  <div className='mt-4 flex flex-wrap gap-1 border-t pt-3'>
                    {node.tech.map((techItem) => (
                      <span
                        key={techItem}
                        className='bg-muted text-foreground/85 rounded px-1.5 py-0.5 font-mono text-[10px] font-medium'
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className='border-border/75 mt-6 border-t pt-5'>
            <h3 className='text-foreground mb-3 text-xs font-bold tracking-wider uppercase'>
              {t('dataLifecycleHeading')}
            </h3>
            <ol className='grid grid-cols-1 gap-3 md:grid-cols-2'>
              {project.architecture.dataFlow.map((step, idx) => (
                <li
                  key={idx}
                  className='bg-background/80 border-border/70 flex items-start gap-3 rounded-xl border p-3 text-xs leading-relaxed'
                >
                  <span className='bg-primary text-primary-foreground mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold'>
                    {idx + 1}
                  </span>
                  <span className='text-foreground/90'>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Separator className='my-12' />

      <section className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
        <div className='space-y-6 lg:col-span-5'>
          <Card className='border-border/85'>
            <CardHeader className='pb-3'>
              <CardTitle className='text-lg'>{t('personalRoleTitle')}</CardTitle>
            </CardHeader>
            <CardContent className='space-y-3'>
              {project.responsibilities.map((item, idx) => (
                <div key={idx} className='flex items-start gap-2.5 text-sm leading-relaxed'>
                  <CheckCircle2 className='text-primary mt-0.5 size-4 shrink-0' />
                  <span className='text-foreground/90'>{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className='border-border/85'>
            <CardHeader className='pb-3'>
              <CardTitle className='text-lg'>{t('techStackTitle')}</CardTitle>
            </CardHeader>
            <CardContent className='flex flex-wrap gap-2'>
              {project.techStack.map((tech) => (
                <Badge key={tech} variant='secondary' className='px-3 py-1 font-mono text-xs'>
                  {tech}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className='space-y-6 lg:col-span-7'>
          <Card className='border-border/85'>
            <CardHeader className='pb-3'>
              <CardTitle className='flex items-center gap-2 text-lg'>
                <ShieldCheck className='text-primary size-5' />
                <span>{t('challengesTitle')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className='space-y-5'>
              {project.challenges.map((ch, idx) => (
                <div key={idx} className='bg-muted/40 border-border/75 space-y-2 rounded-xl border p-4'>
                  <h3 className='text-foreground text-sm font-bold'>{ch.title}</h3>
                  <p className='text-muted-foreground text-xs leading-relaxed'>
                    <strong className='text-foreground'>{t('issuePrefix')} </strong>
                    {ch.problem}
                  </p>
                  <p className='text-foreground/90 text-xs leading-relaxed'>
                    <strong className='text-primary'>{t('resolutionPrefix')} </strong>
                    {ch.solution}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className='border-border/85'>
            <CardHeader className='pb-3'>
              <CardTitle className='flex items-center gap-2 text-lg'>
                <TrendingUp className='text-primary size-5' />
                <span>{t('outcomesTitle')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
                {project.metrics.map((metric) => (
                  <div key={metric.label} className='bg-muted/45 border-border/70 rounded-xl border p-3.5'>
                    <p className='text-primary font-mono text-xl font-extrabold'>{metric.value}</p>
                    <p className='text-foreground mt-0.5 text-xs font-semibold'>{metric.label}</p>
                    <p className='text-muted-foreground mt-1 text-[11px] leading-snug'>{metric.detail}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className='my-12' />

      <nav aria-label={t('nextNavAria')} className='grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-center'>
        <Link
          href={`/${prev.id}`}
          className='bg-card border-border/85 hover:border-primary/45 group flex flex-col gap-1 rounded-xl border p-4 transition-colors'
        >
          <span className='text-muted-foreground inline-flex items-center gap-1 text-xs'>
            <ArrowLeft className='size-3.5 transition-transform group-hover:-translate-x-0.5' />
            {t('prevProject')}
          </span>
          <span className='text-foreground group-hover:text-primary text-sm font-semibold transition-colors'>
            {prev.shortTitle}
          </span>
        </Link>

        <div className='flex justify-center'>
          <Button asChild variant='outline' size='md' className='min-h-11 w-full sm:w-auto'>
            <Link href='/#projects'>{t('allProjectsBtn')}</Link>
          </Button>
        </div>

        <Link
          href={`/${next.id}`}
          className='bg-card border-border/85 hover:border-primary/45 group flex flex-col items-end gap-1 rounded-xl border p-4 text-right transition-colors'
        >
          <span className='text-muted-foreground inline-flex items-center gap-1 text-xs'>
            {t('nextProject')}
            <ArrowRight className='size-3.5 transition-transform group-hover:translate-x-0.5' />
          </span>
          <span className='text-foreground group-hover:text-primary text-sm font-semibold transition-colors'>
            {next.shortTitle}
          </span>
        </Link>
      </nav>
    </article>
  )
}
