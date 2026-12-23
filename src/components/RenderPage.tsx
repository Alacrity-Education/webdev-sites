import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Arrow } from './Logo'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** The title of an inner page. */
export const PageHead: React.FC<{ hero: Hero }> = ({ hero }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    <Arrow />
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    {home ? (
      <div className="hero">
        <div className="wrap">
          <h1>{joined(page.hero.title)}</h1>
          <p className="lead">{page.hero.lead}</p>
          <Buttons actions={page.hero.actions} />
        </div>
        <div className="hero-photo">
          {/* Taller than its box on phones, so the browser needs more than 100vw there. */}
          <Picture media={page.hero.image!} priority sizes="(min-width: 60rem) 100vw, 200vw" />
        </div>
      </div>
    ) : (
      <PageHead hero={page.hero} />
    )}
    <RenderBlocks blocks={page.layout} />
  </>
)
