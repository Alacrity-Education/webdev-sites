import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page }) => (
  <>
    <Hero hero={page.hero} />
    <RenderBlocks blocks={page.layout} />
  </>
)
