import React from 'react'
import { getTranslations } from 'next-intl/server'
import { Check, Code2, Database, Globe2, Palette } from 'lucide-react'
import { getPortfolioData } from '@/data/portfolio'
import { Badge } from '@/components/ui/badge'
import { BentoCard, BentoGrid } from '@/components/magicui/bento-grid'
import { BorderBeam } from '@/components/magicui/border-beam'
import { Marquee } from '@/components/magicui/marquee'

const groupIcons: Record<string, React.ReactNode> = {
  'frontend-core': <Code2 className='size-5' />,
  'ui-design-systems': <Palette className='size-5' />,
  'state-data-sync': <Database className='size-5' />,
  'gis-backend-tooling': <Globe2 className='size-5' />
}

export async function SkillsBentoSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'Skills' })
  const { skillBento, allTechMarquee } = getPortfolioData(locale)

  return (
    <section id='skills' className='scroll-mt-24 py-16 sm:py-20'>
      <div className='mb-10 space-y-2'>
        <p className='text-primary font-mono text-xs font-semibold tracking-wider uppercase'>{t('eyebrow')}</p>
        <h2 className='text-foreground text-2xl font-bold tracking-tight sm:text-3xl'>{t('title')}</h2>
        <p className='text-muted-foreground max-w-2xl text-sm leading-relaxed sm:text-base'>{t('description')}</p>
      </div>

      <BentoGrid>
        {skillBento.map((group, idx) => (
          <BentoCard
            key={group.id}
            title={group.title}
            subtitle={group.subtitle}
            description={group.description}
            icon={groupIcons[group.id]}
            className={group.colSpan}
            footerSlot={
              <ul className='grid grid-cols-1 gap-1.5 sm:grid-cols-2'>
                {group.highlights.map((hl) => (
                  <li key={hl} className='text-muted-foreground flex items-center gap-1.5 text-xs'>
                    <Check className='text-primary size-3.5 shrink-0' />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            }
          >
            {idx === 0 ? <BorderBeam duration={14} /> : null}
            <div className='flex flex-wrap gap-2 pt-1'>
              {group.skills.map((skill) => (
                <Badge
                  key={skill.name}
                  variant={skill.level === 'Core' ? 'secondary' : 'outline'}
                  className='px-2.5 py-1 font-mono text-xs'
                >
                  <span>{skill.name}</span>
                  {skill.level === 'Core' ? (
                    <span className='bg-primary ml-1 size-1.5 rounded-full' aria-label={t('coreSkillAria')} />
                  ) : null}
                </Badge>
              ))}
            </div>
          </BentoCard>
        ))}
      </BentoGrid>

      <div className='bg-card/70 border-border/75 mt-6 overflow-hidden rounded-2xl border py-3.5'>
        <Marquee durationSeconds={36}>
          {allTechMarquee.map((tech) => (
            <span
              key={tech}
              className='bg-muted/70 text-foreground/85 border-border/70 inline-flex items-center rounded-lg border px-3 py-1 font-mono text-xs font-medium'
            >
              {tech}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
