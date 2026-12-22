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
        Date preluate din{' '}
        {page.sources.map((s, i) => (
          <React.Fragment key={s.href}>
            {i > 0 && (i === page.sources!.length - 1 ? ' și ' : ', ')}
            <A href={s.href}>{s.label}</A>
          </React.Fragment>
        ))}
        , citite la 22{' '}decembrie 2026. Paginile nu au dată: verifică la telefon dimensiunile și condițiile înainte de comandă.
      </p>
    )}
  </>
)
