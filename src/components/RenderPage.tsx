import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Hero } from './Hero'
import { A } from './Md'

const TEXT = {
  ro: 'Sunați pentru confirmare înainte să vă bazați pe un detaliu. Pe site-ul firmei:',
  en: 'Please phone to confirm before you rely on a detail. On the company website:',
}

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <Hero hero={page.hero} home={home} />
    <RenderBlocks blocks={page.layout} lang={page.lang} />
    {page.source && (
      <p className="wrap sources">
        {TEXT[page.lang]} <A href={page.source.href}>{page.source.label}</A>
      </p>
    )}
  </>
)
