import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { T } from '@/i18n'
import type { Page } from '@/types'
import { Hero } from './Hero'
import { A } from './Md'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => {
  const { offer } = T[page.lang]
  return (
    <>
      <Hero hero={page.hero} home={page.slug === 'home' || page.slug === 'hu'} lang={page.lang} />
      <RenderBlocks blocks={page.layout} lang={page.lang} />
      {page.offer && (
        <section className="ask">
          <div className="wrap">
            <div>
              <h2>{offer.title}</h2>
              <p>{offer.text}</p>
            </div>
            <A className="btn" href={offer.href}>
              {offer.label}
            </A>
          </div>
        </section>
      )}
    </>
  )
}
