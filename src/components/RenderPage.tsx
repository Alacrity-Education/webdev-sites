import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { langOf } from '@/data/site'
import type { Page } from '@/types'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => {
  const lang = langOf(page.slug)
  return (
    <>
      <Hero hero={page.hero} lang={lang} />
      <RenderBlocks blocks={page.layout} lang={lang} />
    </>
  )
}
