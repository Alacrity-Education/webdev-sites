import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page; drawing?: boolean }> = ({ page, drawing }) => (
  <>
    <Hero drawing={drawing} hero={page.hero} />
    <RenderBlocks blocks={page.layout} />
  </>
)
