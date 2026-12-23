import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <Hero hero={page.hero} home={home} lang={page.lang} />
    <RenderBlocks blocks={page.layout} lang={page.lang} />
  </>
)
