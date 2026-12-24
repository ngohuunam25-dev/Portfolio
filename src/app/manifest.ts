import type { MetadataRoute } from 'next'
import { getPortfolioData } from '@/data/portfolio'
import { getRawMessages } from '@/lib/seo'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  const raw = getRawMessages('vi')
  const { personal } = getPortfolioData('vi')

  return {
    name: `${personal.fullName} (${personal.displayName}) — ${personal.role}`,
    short_name: raw.Metadata.shortName,
    description: personal.subheadline,
    start_url: '/vi',
    display: 'standalone',
    background_color: raw.Metadata.backgroundColor,
    theme_color: raw.Metadata.themeColor,
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon'
      }
    ]
  }
}
