import type { MetadataRoute } from 'next'
import { routing } from '@/i18n/routing'
import { getPortfolioData } from '@/data/portfolio'
import { getSiteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl('vi')
  const now = new Date()
  const { projects } = getPortfolioData('vi')

  const entries: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1
    }
  ]

  for (const locale of routing.locales) {
    entries.push({
      url: `${siteUrl}/${locale}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: locale === routing.defaultLocale ? 1 : 0.9
    })

    entries.push({
      url: `${siteUrl}/${locale}/resume`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85
    })

    for (const project of projects) {
      entries.push({
        url: `${siteUrl}/${locale}/${project.id}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: project.featured ? 0.8 : 0.7
      })
    }
  }

  return entries
}
