import React from 'react'
import { getTranslations } from 'next-intl/server'
import { ArrowRight, Cpu, ExternalLink, GitBranch, Users } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { getPortfolioData, type PortfolioProject } from '@/data/portfolio'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ProjectVisualPreview } from '@/components/portfolio/project-visual-preview'

interface ProjectGridLabels {
  teamCount: (count: number) => string
  archPrefix: (badge: string) => string
  roleLabel: string
  viewDetailCta: string
  liveBtn: string
  sourceBtn: string
}

export async function ProjectsSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'Projects' })
  const { projects: allProjects } = getPortfolioData(locale)
  const featuredProjects = allProjects.filter((p) => p.featured)

  const labels: ProjectGridLabels = {
    teamCount: (count) => t('teamCount', { count }),
    archPrefix: (badge) => t('archPrefix', { badge }),
    roleLabel: t('roleLabel'),
    viewDetailCta: t('viewDetailCta'),
    liveBtn: t('liveBtn'),
    sourceBtn: t('sourceBtn')
  }

  return (
    <section id='projects' className='scroll-mt-24 py-16 sm:py-20'>
      <div className='mb-8 space-y-2'>
        <p className='text-primary font-mono text-xs font-semibold tracking-wider uppercase'>{t('eyebrow')}</p>
        <h2 className='text-foreground text-2xl font-bold tracking-tight sm:text-3xl'>{t('title')}</h2>
        <p className='text-muted-foreground max-w-2xl text-sm leading-relaxed sm:text-base'>{t('description')}</p>
      </div>

      <Tabs defaultValue='featured' className='w-full'>
        <TabsList className='mb-2'>
          <TabsTrigger value='featured'>{t('tabFeatured', { count: featuredProjects.length })}</TabsTrigger>
          <TabsTrigger value='all'>{t('tabAll', { count: allProjects.length })}</TabsTrigger>
        </TabsList>

        <TabsContent value='featured'>
          <ProjectGrid projects={featuredProjects} locale={locale} labels={labels} />
        </TabsContent>

        <TabsContent value='all'>
          <ProjectGrid projects={allProjects} locale={locale} labels={labels} />
        </TabsContent>
      </Tabs>
    </section>
  )
}

function ProjectGrid({
  projects,
  locale,
  labels
}: {
  projects: PortfolioProject[]
  locale: string
  labels: ProjectGridLabels
}) {
  return (
    <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
      {projects.map((project) => (
        <Card
          key={project.id}
          className='group border-border/85 hover:border-primary/45 flex flex-col justify-between overflow-hidden pt-4 transition-all duration-200 hover:shadow-md'
        >
          <div>
            <div className='px-5'>
              <Link href={`/${project.id}`} className='block focus:outline-none' aria-label={project.title}>
                <ProjectVisualPreview project={project} locale={locale} size='card' />
              </Link>
            </div>

            <CardHeader className='pt-5 pb-2'>
              <div className='flex flex-wrap items-center justify-between gap-2 text-xs'>
                <Badge variant='secondary' className='font-medium'>
                  {project.category}
                </Badge>
                <div className='text-muted-foreground flex items-center gap-3 font-mono text-[11px]'>
                  <span>{project.period}</span>
                  <span className='inline-flex items-center gap-1'>
                    <Users className='size-3' />
                    {labels.teamCount(project.teamSize)}
                  </span>
                </div>
              </div>

              <Link href={`/${project.id}`} className='group/title mt-1.5 block'>
                <h3 className='text-foreground group-hover/title:text-primary text-lg leading-snug font-bold tracking-tight transition-colors sm:text-xl'>
                  {project.title}
                </h3>
              </Link>
              <p className='text-muted-foreground text-sm leading-relaxed'>{project.tagline}</p>
            </CardHeader>

            <CardContent className='space-y-4 pt-2'>
              <div className='bg-muted/55 border-border/80 rounded-xl border p-3.5'>
                <div className='text-primary mb-1 flex items-center gap-1.5 font-mono text-xs font-semibold'>
                  <Cpu className='size-3.5 shrink-0' />
                  <span>{labels.archPrefix(project.architecture.badge)}</span>
                </div>
                <p className='text-muted-foreground text-xs leading-relaxed'>{project.architecture.summary}</p>
              </div>

              <p className='text-foreground/85 text-xs'>
                <span className='text-muted-foreground font-medium'>{labels.roleLabel} </span>
                <span className='font-semibold'>{project.role}</span>
              </p>

              <div className='flex flex-wrap gap-1.5'>
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant='outline' className='font-mono text-[11px]'>
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </div>

          <CardFooter className='border-border/60 mt-4 flex items-center justify-between gap-2 border-t pt-4'>
            <Button asChild variant='default' size='sm' className='min-h-9 rounded-lg'>
              <Link href={`/${project.id}`}>
                <span>{labels.viewDetailCta}</span>
                <ArrowRight className='size-3.5' />
              </Link>
            </Button>

            <div className='flex items-center gap-1.5'>
              {project.links.live ? (
                <Button asChild variant='outline' size='sm' className='h-9 px-2.5'>
                  <a href={project.links.live} target='_blank' rel='noopener noreferrer'>
                    <ExternalLink className='size-3.5' />
                    <span className='sr-only sm:not-sr-only'>{labels.liveBtn}</span>
                  </a>
                </Button>
              ) : null}
              {project.links.repo ? (
                <Button asChild variant='outline' size='sm' className='h-9 px-2.5'>
                  <a href={project.links.repo} target='_blank' rel='noopener noreferrer'>
                    <GitBranch className='size-3.5' />
                    <span className='sr-only sm:not-sr-only'>{labels.sourceBtn}</span>
                  </a>
                </Button>
              ) : null}
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
