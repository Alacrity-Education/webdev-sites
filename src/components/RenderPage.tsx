import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Title, short text and at most one photo. */
export const PageHead: React.FC<{ hero: Hero; home?: boolean }> = ({ hero, home }) => (
  <div className={`${home ? 'hero' : 'page-head'}${hero.image ? ' with-photo' : ''}`}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.image && <Picture media={hero.image} priority />}
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <PageHead hero={page.hero} home={home} />
    <RenderBlocks blocks={page.layout} />
  </>
)
