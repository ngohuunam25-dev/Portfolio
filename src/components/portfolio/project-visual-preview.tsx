import React from 'react'
import Image from 'next/image'
import { CheckCircle2, FileSpreadsheet, Globe, Layers, MapPin, Navigation, Search, Users } from 'lucide-react'
import type { PortfolioProject } from '@/data/portfolio'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import viMessages from '../../../messages/vi.json'
import enMessages from '../../../messages/en.json'

export type VisualPreviewDictionary = typeof viMessages.VisualPreview

export function getVisualPreviewDictionary(locale: string = 'vi'): VisualPreviewDictionary {
  return locale === 'en' ? enMessages.VisualPreview : viMessages.VisualPreview
}

interface ProjectVisualPreviewProps {
  project: PortfolioProject
  locale?: string
  size?: 'card' | 'detail'
  className?: string
}

export function ProjectVisualPreview({
  project,
  locale = 'vi',
  size = 'card',
  className
}: ProjectVisualPreviewProps) {
  const copy = getVisualPreviewDictionary(locale)
  const screen = project.screens[0]
  const isDetail = size === 'detail'

  return (
    <div
      data-ui='true'
      className={cn(
        'bg-muted/40 border-border/80 relative w-full overflow-hidden rounded-xl border',
        isDetail ? 'aspect-[16/9] min-h-[260px]' : 'aspect-[16/10]',
        className
      )}
    >
      <div className='bg-card/90 border-border/70 flex h-8 items-center justify-between border-b px-3'>
        <div className='flex items-center gap-1.5'>
          <span className='size-2.5 rounded-full bg-rose-400/80' />
          <span className='size-2.5 rounded-full bg-amber-400/80' />
          <span className='size-2.5 rounded-full bg-emerald-400/80' />
        </div>
        <span className='text-muted-foreground truncate px-2 font-mono text-[11px]'>
          {project.links.live ? project.links.live.replace(/^https?:\/\//, '') : `${project.id}${copy.workspaceSuffix}`}
        </span>
        <span className='text-primary font-mono text-[10px] font-medium'>{project.category}</span>
      </div>

      <div className='relative h-[calc(100%-2rem)] w-full'>
        {project.coverImage ? (
          <div className='relative h-full w-full'>
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              sizes={isDetail ? '(max-width: 1024px) 100vw, 1024px' : '(max-width: 768px) 100vw, 520px'}
              className='object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]'
            />
            <div className='pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-3.5'>
              <div className='flex flex-wrap items-center gap-1.5'>
                {screen?.highlights.map((tag) => (
                  <span
                    key={tag}
                    className='rounded-md border border-white/20 bg-black/55 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-xs'
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <DomainWorkspaceMock
            type={screen?.type || 'cms-workflow'}
            project={project}
            isDetail={isDetail}
            copy={copy}
          />
        )}
      </div>
    </div>
  )
}

function DomainWorkspaceMock({
  type,
  project,
  isDetail,
  copy
}: {
  type: PortfolioProject['screens'][number]['type']
  project: PortfolioProject
  isDetail: boolean
  copy: VisualPreviewDictionary
}) {
  if (type === 'map-gis' || type === 'rental-map') {
    const mapData = type === 'map-gis' ? copy.mapGis : copy.rentalMap
    return (
      <div className='bg-card grid h-full w-full grid-cols-12'>
        <div className='border-border/70 bg-background/70 col-span-5 flex flex-col justify-between border-r p-3 sm:p-4'>
          <div className='space-y-2'>
            <div className='bg-muted/80 text-muted-foreground flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px]'>
              <Search className='size-3 shrink-0' />
              <span className='truncate'>{mapData.searchPlaceholder}</span>
            </div>
            <div className='space-y-1.5'>
              {mapData.items.map((item) => (
                <div
                  key={item.code}
                  className={cn(
                    'rounded-lg border p-2 text-[11px]',
                    item.active ? 'border-primary/50 bg-primary/10' : 'bg-card/80 border-border/60'
                  )}
                >
                  <div className='text-foreground font-mono font-semibold'>{item.code}</div>
                  <div className='text-muted-foreground truncate text-[10px]'>{item.status}</div>
                </div>
              ))}
            </div>
          </div>

          <div className='text-muted-foreground hidden items-center justify-between pt-2 font-mono text-[10px] sm:flex'>
            <span>{mapData.sdkLabel}</span>
            <span className='text-emerald-500'>{copy.syncedStatus}</span>
          </div>
        </div>

        <div className='relative col-span-7 overflow-hidden bg-sky-950/10 p-3 dark:bg-sky-950/25'>
          <div
            aria-hidden='true'
            className='pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:24px_24px]'
          />
          <svg
            aria-hidden='true'
            viewBox='0 0 240 160'
            className='text-primary/35 absolute inset-0 h-full w-full'
            fill='none'
          >
            <polygon
              points='36,34 142,20 206,68 182,134 68,140 26,88'
              stroke='currentColor'
              strokeWidth='1.75'
              strokeDasharray='4 3'
              fill='currentColor'
              fillOpacity='0.12'
            />
          </svg>

          <div className='bg-primary text-primary-foreground absolute top-[28%] left-[38%] flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold shadow-sm'>
            <MapPin className='size-3' />
            <span>{mapData.primaryPin}</span>
          </div>
          <div className='bg-card text-foreground border-border absolute top-[58%] left-[60%] flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium shadow-2xs'>
            <Navigation className='text-primary size-2.5' />
            <span>{mapData.secondaryPin}</span>
          </div>

          <div className='bg-background/90 border-border/80 absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-1 rounded-lg border px-2.5 py-1.5 backdrop-blur-xs'>
            <span className='text-foreground font-mono text-[10px] font-medium'>{project.architecture.badge}</span>
            {isDetail ? (
              <Badge variant='secondary' className='text-[10px]'>
                {copy.viewportCacheBadge}
              </Badge>
            ) : null}
          </div>
        </div>
      </div>
    )
  }

  if (type === 'doc-engine') {
    const docData = copy.docEngine
    return (
      <div className='bg-card grid h-full w-full grid-cols-12 gap-3 p-3 sm:p-4'>
        <div className='col-span-7 flex flex-col justify-between gap-2'>
          <div className='space-y-1.5'>
            <div className='text-muted-foreground flex items-center justify-between font-mono text-[10px]'>
              <span>{docData.headerLabel}</span>
              <span className='text-primary font-semibold'>{docData.periodTag}</span>
            </div>
            {docData.rows.map((row) => (
              <div
                key={row.partner}
                className='bg-background/80 border-border/70 flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[11px]'
              >
                <span className='text-foreground truncate font-medium'>{row.partner}</span>
                <span
                  className={cn(
                    'ml-2 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium',
                    row.ok
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : 'bg-amber-500/15 text-amber-600'
                  )}
                >
                  {row.state}
                </span>
              </div>
            ))}
          </div>
          <div className='text-muted-foreground font-mono text-[10px]'>{project.architecture.badge}</div>
        </div>

        <div className='bg-background border-primary/30 col-span-5 flex flex-col justify-between rounded-lg border p-2.5 shadow-2xs'>
          <div className='space-y-1.5'>
            <div className='flex items-center justify-between'>
              <span className='bg-primary/12 text-primary inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold'>
                <FileSpreadsheet className='size-3' />
                {docData.docExt}
              </span>
              <CheckCircle2 className='size-3.5 text-emerald-500' />
            </div>
            <div className='text-foreground text-[11px] leading-tight font-semibold'>{docData.docTitle}</div>
            <div className='space-y-1 pt-1'>
              <div className='bg-muted h-1.5 w-full rounded' />
              <div className='bg-muted h-1.5 w-4/5 rounded' />
              <div className='bg-muted h-1.5 w-3/5 rounded' />
            </div>
          </div>
          <div className='bg-primary text-primary-foreground rounded-md py-1 text-center font-mono text-[10px] font-medium'>
            {docData.exportBtn}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='bg-card flex h-full w-full flex-col justify-between p-3.5 sm:p-4'>
      <div className='flex items-center justify-between gap-2'>
        <div className='flex items-center gap-2'>
          <div className='bg-primary/12 text-primary flex size-7 items-center justify-center rounded-lg'>
            {type === 'recruitment-portal' ? <Users className='size-3.5' /> : <Layers className='size-3.5' />}
          </div>
          <div>
            <div className='text-foreground text-xs font-semibold'>{project.shortTitle}</div>
            <div className='text-muted-foreground text-[10px]'>{project.clientOrOrg}</div>
          </div>
        </div>
        <Badge variant='outline' className='font-mono text-[10px]'>
          {type === 'recruitment-portal' ? copy.reduxBadge : copy.crudBadge}
        </Badge>
      </div>

      <div className='my-2 grid grid-cols-3 gap-2'>
        {(project.screens[0]?.highlights || project.techStack.slice(0, 3)).map((item) => (
          <div key={item} className='bg-background/80 border-border/70 rounded-lg border p-2'>
            <Globe className='text-primary mb-1 size-3.5' />
            <div className='text-foreground line-clamp-2 text-[11px] leading-snug font-medium'>{item}</div>
          </div>
        ))}
      </div>

      <div className='bg-muted/60 text-muted-foreground flex items-center justify-between rounded-lg px-2.5 py-1.5 font-mono text-[10px]'>
        <span className='truncate'>{project.architecture.badge}</span>
        <span className='text-primary shrink-0 font-semibold'>{copy.readyStatus}</span>
      </div>
    </div>
  )
}
