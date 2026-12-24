import React from 'react'
import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { SiteNavbar } from '@/components/layout/site-navbar'
import { SiteFooter } from '@/components/layout/site-footer'
import { buildHomeMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return buildHomeMetadata(locale, false)
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <div className='relative flex min-h-dvh flex-col overflow-x-clip'>
        <SiteNavbar />
        <main className='mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6'>{children}</main>
        <SiteFooter locale={locale} />
      </div>
    </NextIntlClientProvider>
  )
}
