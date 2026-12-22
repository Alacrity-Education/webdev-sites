import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Buttons, joined, Md } from './Md'

/** The title of a page; on the home page the row of materials follows straight after it. */
export const PageHead: React.FC<{ hero: Hero; home?: boolean }> = ({ hero, home }) => (
  <div className={home ? 'page-head home-head wrap' : 'page-head wrap'}>
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <PageHead hero={page.hero} home={home} />
    {home && <RenderBlocks blocks={[{ blockType: 'ranges' }]} row />}
    <RenderBlocks blocks={page.layout} />
  </>
)
