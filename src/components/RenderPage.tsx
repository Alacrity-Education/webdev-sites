import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { pathOf } from '@/utilities/siteMetadata'
import { Hero } from './Hero'
import { Kin } from './Kin'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => {
  const home = page.slug === 'home' || page.slug === 'en'
  return (
    <>
      <Hero hero={page.hero} home={home} lang={page.lang}>
        {!home && <Kin lang={page.lang} path={pathOf(page.slug)} />}
      </Hero>
      <RenderBlocks blocks={page.layout} lang={page.lang} />
    </>
  )
}
