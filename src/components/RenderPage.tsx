import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Hero, HomeHero } from './Hero'

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    {home ? <HomeHero hero={page.hero} /> : <Hero hero={page.hero} />}
    <RenderBlocks blocks={page.layout} />
  </>
)
