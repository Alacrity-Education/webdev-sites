import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Showroom } from '@/blocks/Showroom'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    <Hero hero={page.hero} />
    <RenderBlocks blocks={page.layout} />
    {page.slug !== 'contact' && <Showroom />}
  </>
)
