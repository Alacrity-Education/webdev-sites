import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <Hero hero={page.hero} home={home} />
    <RenderBlocks blocks={page.layout} />
    <p className="wrap sources">Verifică la telefon dimensiunile și condițiile înainte de comandă.</p>
  </>
)
