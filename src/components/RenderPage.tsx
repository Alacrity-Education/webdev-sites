import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Hero } from './Hero'
import { A } from './Md'

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <Hero hero={page.hero} home={home} />
    <RenderBlocks blocks={page.layout} />
    {page.sources?.[0] && (
      <p className="wrap sources">
        Please confirm by phone before you rely on a detail. On the company website: <A href={page.sources[0].href}>{page.sources[0].label}</A>
      </p>
    )}
  </>
)
