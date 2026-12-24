import type { Metadata } from 'next'
import viMessages from '../../messages/vi.json'
import enMessages from '../../messages/en.json'
import zhMessages from '../../messages/zh.json'
import { getPortfolioData, getProjectById } from '@/data/portfolio'

const messagesMap = {
  vi: viMessages,
  en: enMessages,
  zh: zhMessages
} as const

type SupportedLocale = keyof typeof messagesMap

function resolveLocale(locale?: string): SupportedLocale {
  if (locale === 'en' || locale === 'zh' || locale === 'vi') return locale
  return 'vi'
}

function formatTemplate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ''))
}

export function getRawMessages(locale?: string) {
  return messagesMap[resolveLocale(locale)]
}

export function getSiteUrl(locale?: string): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  const jsonUrl = getRawMessages(locale).Metadata.siteUrl.trim()
  return (envUrl || jsonUrl).replace(/\/+$/, '')
}

function buildLanguageAlternates(siteUrl: string, subPath: string = '') {
  const cleanSub = subPath ? (subPath.startsWith('/') ? subPath : `/${subPath}`) : ''
  return {
    'vi-VN': `${siteUrl}/vi${cleanSub}`,
    'en-US': `${siteUrl}/en${cleanSub}`,
    'zh-CN': `${siteUrl}/zh${cleanSub}`,
    'x-default': `${siteUrl}/vi${cleanSub}`
  }
}

function getAlternateOgLocales(currentOgLocale: string): string[] {
  const all = ['vi_VN', 'en_US', 'zh_CN']
  return all.filter((loc) => loc !== currentOgLocale)
}

export function buildHomeMetadata(locale: string = 'vi', isRoot: boolean = false): Metadata {
  const loc = resolveLocale(locale)
  const raw = getRawMessages(loc)
  const meta = raw.Metadata
  const { personal } = getPortfolioData(loc)
  const siteUrl = getSiteUrl(loc)

  const vars = {
    fullName: personal.fullName,
    displayName: personal.displayName,
    role: personal.role
  }

  const defaultTitle = formatTemplate(meta.titleDefault, vars)
  const siteName = formatTemplate(meta.siteName, vars)
  const description = formatTemplate(meta.description, vars)
  const ogTitle = formatTemplate(meta.ogTitle, vars)
  const ogDescription = formatTemplate(meta.ogDescription, vars)
  const ogImageAlt = formatTemplate(meta.ogImageAlt, vars)

  const canonicalUrl = isRoot ? siteUrl : `${siteUrl}/${loc}`
  const ogImageUrl = `${siteUrl}/og/home-${loc}.png`

  return {
    metadataBase: new URL(siteUrl),
    applicationName: meta.shortName,
    title: isRoot
      ? defaultTitle
      : {
          default: defaultTitle,
          template: formatTemplate(meta.titleTemplate, vars)
        },
    description,
    keywords: meta.keywords,
    authors: [{ name: personal.fullName, url: siteUrl }],
    creator: personal.fullName,
    publisher: personal.fullName,
    category: meta.category,
    alternates: {
      canonical: canonicalUrl,
      languages: buildLanguageAlternates(siteUrl, '')
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      siteName,
      title: ogTitle,
      description: ogDescription,
      locale: meta.ogLocale,
      alternateLocale: getAlternateOgLocales(meta.ogLocale),
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
          type: 'image/png'
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      creator: personal.displayName,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt
        }
      ]
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1
      }
    },
    other: {
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:type': 'image/png'
    }
  }
}

export function buildResumeMetadata(locale: string = 'vi'): Metadata {
  const loc = resolveLocale(locale)
  const raw = getRawMessages(loc)
  const meta = raw.Metadata
  const resumeCopy = raw.Resume
  const { personal } = getPortfolioData(loc)
  const siteUrl = getSiteUrl(loc)

  const vars = {
    fullName: personal.fullName,
    displayName: personal.displayName,
    role: personal.role
  }

  const siteName = formatTemplate(meta.siteName, vars)
  const title = resumeCopy.metaTitle
  const description = resumeCopy.metaDescription
  const ogImageAlt = formatTemplate(meta.resumeOgImageAlt, vars)
  const canonicalUrl = `${siteUrl}/${loc}/resume`
  const ogImageUrl = `${siteUrl}/og/resume-${loc}.png`

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: meta.keywords,
    authors: [{ name: personal.fullName, url: siteUrl }],
    alternates: {
      canonical: canonicalUrl,
      languages: buildLanguageAlternates(siteUrl, '/resume')
    },
    openGraph: {
      type: 'profile',
      url: canonicalUrl,
      siteName,
      title,
      description,
      locale: meta.ogLocale,
      alternateLocale: getAlternateOgLocales(meta.ogLocale),
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
          type: 'image/png'
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt
        }
      ]
    },
    other: {
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:type': 'image/png'
    }
  }
}

export function buildProjectMetadata(locale: string = 'vi', projectId: string): Metadata {
  const loc = resolveLocale(locale)
  const raw = getRawMessages(loc)
  const meta = raw.Metadata
  const detailCopy = raw.ProjectDetail
  const { personal } = getPortfolioData(loc)
  const project = getProjectById(projectId, loc)
  const siteUrl = getSiteUrl(loc)

  if (!project) {
    return {
      title: detailCopy.notFoundMetaTitle,
      robots: { index: false, follow: false }
    }
  }

  const vars = {
    fullName: personal.fullName,
    displayName: personal.displayName,
    role: personal.role,
    shortTitle: project.shortTitle,
    title: project.title
  }

  const siteName = formatTemplate(meta.siteName, vars)
  const title = formatTemplate(detailCopy.metaTitle, vars)
  const description = `${project.tagline} (${project.architecture.badge})`
  const ogImageAlt = formatTemplate(meta.projectOgImageAlt, vars)
  const canonicalUrl = `${siteUrl}/${loc}/${project.id}`
  const ogImageUrl = `${siteUrl}/og/projects/${project.id}-${loc}.png`
  const mergedKeywords = Array.from(new Set([...project.techStack, project.shortTitle, project.category, ...meta.keywords]))

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: mergedKeywords,
    authors: [{ name: personal.fullName, url: siteUrl }],
    alternates: {
      canonical: canonicalUrl,
      languages: buildLanguageAlternates(siteUrl, `/${project.id}`)
    },
    openGraph: {
      type: 'article',
      url: canonicalUrl,
      siteName,
      title: `${project.title} | ${personal.fullName}`,
      description,
      locale: meta.ogLocale,
      alternateLocale: getAlternateOgLocales(meta.ogLocale),
      tags: project.techStack,
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
          type: 'image/png'
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.shortTitle} | ${personal.fullName}`,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt
        }
      ]
    },
    other: {
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:type': 'image/png'
    }
  }
}
