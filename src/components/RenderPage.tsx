import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Sheet } from './Sheet'

/** The title of an inner page. */
export const PageHead: React.FC<{ hero: Hero }> = ({ hero }) => (
  <div className="page-head wrap">
    <div>
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    {home ? (
      <div className="hero wrap">
        <div>
          <h1>{joined(page.hero.title)}</h1>
          <p className="lead">{page.hero.lead}</p>
          <Buttons actions={page.hero.actions} />
        </div>
        <Sheet />
      </div>
    ) : (
      <PageHead hero={page.hero} />
    )}
    <RenderBlocks blocks={page.layout} />
  </>
)
