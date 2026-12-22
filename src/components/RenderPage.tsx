import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { ContactStrip } from './ContactStrip'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <Hero hero={page.hero} home={home} />
    {home && <ContactStrip lang={page.lang} />}
    <RenderBlocks blocks={page.layout} lang={page.lang} />
  </>
)
