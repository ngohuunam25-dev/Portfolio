import React from 'react'
import type { Metadata } from 'next'
import { buildHomeMetadata } from '@/lib/seo'
import { HomeJsonLd } from '@/components/seo/json-ld'
import { RootRedirect } from '@/components/seo/root-redirect'
import { routing } from '@/i18n/routing'

export const metadata: Metadata = buildHomeMetadata(routing.defaultLocale, true)

export default function RootPage() {
  return (
    <>
      <HomeJsonLd locale={routing.defaultLocale} />
      <RootRedirect to={`/${routing.defaultLocale}`} />
    </>
  )
}
