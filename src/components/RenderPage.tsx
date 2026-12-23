import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Hero } from './Hero'
import { A } from './Md'

const TEXT = {
  ro: { from: 'Preluat din', and: ' și ', end: 'de pe site-ul oficial, citite pe 23\u00a0decembrie\u00a02026. Paginile de acolo nu spun când au fost actualizate, așa că sunați înainte să vă bazați pe un detaliu.' },
  en: { from: 'Taken from', and: ' and ', end: 'on the official website, read on 23\u00a0December\u00a02026. Those pages do not say when they were last updated, so please phone before you rely on a detail.' },
}

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => {
  const t = TEXT[page.lang]
  return (
    <>
      <Hero hero={page.hero} home={home} />
      <RenderBlocks blocks={page.layout} lang={page.lang} />
      {page.sources && (
        <p className="wrap sources">
          {t.from}{' '}
          {page.sources.map((s, i) => (
            <React.Fragment key={s.href}>
              {i > 0 && (i === page.sources!.length - 1 ? t.and : ', ')}
              <A href={s.href}>{s.label}</A>
            </React.Fragment>
          ))}{' '}
          {t.end}
        </p>
      )}
    </>
  )
}
