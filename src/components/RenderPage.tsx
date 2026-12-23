import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Hero } from './Hero'
import { Shell } from './Shell'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <Shell lang={page.lang} other={page.other}>
    <Hero hero={page.hero} home={page.slug === '' || page.slug === 'en'} lang={page.lang} />
    <RenderBlocks blocks={page.layout} lang={page.lang} />
  </Shell>
)
