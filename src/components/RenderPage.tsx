import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    <Hero hero={page.hero} home={page.slug === 'home' || page.slug === 'en'} lang={page.lang} />
    <RenderBlocks blocks={page.layout} lang={page.lang} />
  </>
)
