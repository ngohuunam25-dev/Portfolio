'use client'

import React from 'react'
import dynamic from 'next/dynamic'
import { HeroProfileStaticCard } from '@/components/portfolio/hero-profile-static-card'

const Hero3DProfileCard = dynamic(() => import('@/components/portfolio/hero-3d-profile-card'), {
  ssr: false,
  loading: () => <HeroProfileStaticCard />
})

export function Hero3DCardLoader() {
  return <Hero3DProfileCard />
}
