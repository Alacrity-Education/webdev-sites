import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Hero } from './Hero'
import { Offer } from './Offer'

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <Hero hero={page.hero} home={home} slug={page.slug} />
    <RenderBlocks blocks={page.layout} />
    {page.offer && <Offer about={page.offer} />}
  </>
)
