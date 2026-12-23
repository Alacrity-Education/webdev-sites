import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { trailOf } from '@/data/catalog'
import type { Page } from '@/types'
import { Hero } from './Hero'
import { HomeHero } from './HomeHero'

export const RenderPage = async ({ page, home }: { page: Page; home?: boolean }) => (
  <>
    {home ? <HomeHero hero={page.hero} /> : <Hero hero={page.hero} trail={await trailOf(page.slug)} />}
    <RenderBlocks blocks={page.layout} />
  </>
)
