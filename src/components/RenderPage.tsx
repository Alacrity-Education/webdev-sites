import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Buttons, joined, Md } from './Md'

/** The title of a page. On the home page it stands on red, with the screw of the logo under it. */
export const PageHead: React.FC<{ hero: Hero; home?: boolean }> = ({ hero, home }) => (
  <div className={home ? 'page-head home-head' : 'page-head'}>
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {home && <img alt="" className="screw" height={260} src="/surub.svg" width={1700} />}
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <PageHead hero={page.hero} home={home} />
    <RenderBlocks blocks={page.layout} home={home} />
  </>
)
