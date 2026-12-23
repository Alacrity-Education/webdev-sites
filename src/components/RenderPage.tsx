import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Hero } from './Hero'
import { A } from './Md'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    <Hero hero={page.hero} home={page.slug === 'home'} />
    <RenderBlocks blocks={page.layout} />
    {page.offer && (
      <section className="ask">
        <div className="wrap">
          <div>
            <h2>Vreți un preț?</h2>
            <p>Sunați la showroom sau scrieți ce ferestre și uși aveți în plan.</p>
          </div>
          <A className="btn" href="/contact#oferta">
            Cum cereți o ofertă
          </A>
        </div>
      </section>
    )}
  </>
)
