import React from 'react'
import { getPortfolioData, type PortfolioProject } from '@/data/portfolio'
import { getRawMessages, getSiteUrl } from '@/lib/seo'

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export function HomeJsonLd({ locale = 'vi' }: { locale?: string }) {
  const siteUrl = getSiteUrl(locale)
  const raw = getRawMessages(locale)
  const portfolio = getPortfolioData(locale)
  const { personal, socials, allTechMarquee, education } = portfolio

  const sameAs = socials
    .map((s) => s.url)
    .filter((url) => url.startsWith('http://') || url.startsWith('https://'))

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: raw.Metadata.shortName,
        description: personal.subheadline,
        inLanguage: locale
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: personal.fullName,
        alternateName: personal.displayName,
        jobTitle: personal.role,
        description: personal.shortBio,
        email: personal.email,
        telephone: personal.phoneHref,
        url: `${siteUrl}/${locale}`,
        image: `${siteUrl}/og/home-${locale}.png`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: personal.location
        },
        alumniOf: education.map((edu) => ({
          '@type': 'CollegeOrUniversity',
          name: edu.institution
        })),
        knowsAbout: allTechMarquee,
        sameAs
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/${locale}#profilepage`,
        url: `${siteUrl}/${locale}`,
        name: personal.fullName,
        mainEntity: { '@id': `${siteUrl}/#person` },
        isPartOf: { '@id': `${siteUrl}/#website` },
        inLanguage: locale
      }
    ]
  }

  return <JsonLdScript data={schema} />
}

export function ResumeJsonLd({ locale = 'vi' }: { locale?: string }) {
  const siteUrl = getSiteUrl(locale)
  const raw = getRawMessages(locale)
  const { personal } = getPortfolioData(locale)

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        url: `${siteUrl}/${locale}/resume`,
        name: raw.Resume.metaTitle,
        description: raw.Resume.metaDescription,
        inLanguage: locale,
        mainEntity: {
          '@type': 'Person',
          name: personal.fullName,
          jobTitle: personal.role,
          email: personal.email
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: raw.Metadata.breadcrumbHome,
            item: `${siteUrl}/${locale}`
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: raw.Metadata.breadcrumbResume,
            item: `${siteUrl}/${locale}/resume`
          }
        ]
      }
    ]
  }

  return <JsonLdScript data={schema} />
}

export function ProjectJsonLd({
  locale = 'vi',
  project
}: {
  locale?: string
  project: PortfolioProject
}) {
  const siteUrl = getSiteUrl(locale)
  const raw = getRawMessages(locale)
  const { personal } = getPortfolioData(locale)

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        url: `${siteUrl}/${locale}/${project.id}`,
        headline: project.title,
        name: project.shortTitle,
        description: project.overview,
        image: `${siteUrl}/og/projects/${project.id}-${locale}.png`,
        inLanguage: locale,
        keywords: project.techStack.join(', '),
        author: {
          '@type': 'Person',
          name: personal.fullName,
          jobTitle: personal.role,
          url: `${siteUrl}/${locale}`
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: raw.Metadata.breadcrumbHome,
            item: `${siteUrl}/${locale}`
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: raw.Metadata.breadcrumbProjects,
            item: `${siteUrl}/${locale}#projects`
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.shortTitle,
            item: `${siteUrl}/${locale}/${project.id}`
          }
        ]
      }
    ]
  }

  return <JsonLdScript data={schema} />
}
