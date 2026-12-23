import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { setLang } from '@/i18n/lang'
import type { Page } from '@/types'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => {
  setLang(page.lang)
  return (
    <>
      <Hero hero={page.hero} home={page.slug === 'home' || page.slug === 'en'} />
      <RenderBlocks blocks={page.layout} />
    </>
  )
}
