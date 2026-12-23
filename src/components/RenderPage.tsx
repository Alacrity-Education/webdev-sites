import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Hero, ShelfHero } from './Hero'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    {page.key === 'home' || page.key === 'products' ? <ShelfHero hero={page.hero} home={page.key === 'home'} lang={page.lang} /> : <Hero hero={page.hero} />}
    <RenderBlocks blocks={page.layout} lang={page.lang} />
  </>
)
