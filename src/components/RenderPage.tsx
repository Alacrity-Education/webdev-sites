import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Hero } from './Hero'
import { A } from './Md'

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <Hero hero={page.hero} home={home} />
    <RenderBlocks blocks={page.layout} />
    {page.sources && (
      <p className="wrap sources">
        Taken from{' '}
        {page.sources.map((s, i) => (
          <React.Fragment key={s.href}>
            {i > 0 && (i === page.sources!.length - 1 ? ' and ' : ', ')}
            <A href={s.href}>{s.label}</A>
          </React.Fragment>
        ))}{' '}
        on the official website, read on 23{'\u00a0'}December 2026. The pages themselves do not say when they were last updated, so please confirm by phone before you rely on a detail.
      </p>
    )}
  </>
)
