import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Ask } from './Ask'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    <Hero hero={page.hero} home={page.slug === 'home'} />
    <RenderBlocks blocks={page.layout} />
    {page.ask && <Ask />}
  </>
)
