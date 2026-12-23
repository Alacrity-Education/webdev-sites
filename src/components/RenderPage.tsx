import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** The title of an inner page. */
export const PageHead: React.FC<{ hero: Hero }> = ({ hero }) => (
  <div className="page-head wrap">
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page: { hero, layout }, home }) => (
  <>
    {home ? (
      <div className="hero">
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          <p className="lead">{joined(hero.lead!)}</p>
          <Buttons actions={hero.actions} />
        </div>
        <figure className="hero-photo">
          <Picture media={hero.photo!} priority />
          <figcaption>{hero.caption}</figcaption>
        </figure>
      </div>
    ) : (
      <PageHead hero={hero} />
    )}
    <RenderBlocks blocks={layout} />
  </>
)
