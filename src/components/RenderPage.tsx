import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    <Hero hero={page.hero} locale={page.locale} />
    <RenderBlocks blocks={page.layout} locale={page.locale} />
  </>
)
