import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Buttons, joined, Md } from './Md'

/** The title of an inner page, with an optional picture or box beside it. */
export const PageHead: React.FC<{ hero: Page['hero']; children?: React.ReactNode }> = ({ hero, children }) => (
  <div className="page-head">
    <div className="wrap">
      <div>
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {children}
    </div>
  </div>
)

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    <PageHead hero={page.hero} />
    <RenderBlocks blocks={page.layout} />
  </>
)
