import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { ContactBand } from './ContactBand'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <Hero hero={page.hero} home={home} />
    <RenderBlocks blocks={page.layout} />
    {page.slug !== 'contact' && <ContactBand />}
  </>
)
