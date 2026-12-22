import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page; lang?: 'ro' | 'en' }> = ({ page, lang }) => (
  <>
    <Hero hero={page.hero} lang={lang} />
    <RenderBlocks blocks={page.layout} />
  </>
)
