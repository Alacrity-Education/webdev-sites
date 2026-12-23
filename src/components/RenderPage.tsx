import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Hose } from './Hose'
import { Buttons, Md } from './Md'

/** The head of a page: title and lead, on inner pages with the drawing of its activity. */
export const PageHead: React.FC<{ hero: Hero; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero' : 'head'}>
    {home && <Hose />}
    <div className="wrap head-row">
      <div className="head-text">
        <h1>{hero.title}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.art === 'hose' ? (
        <div className="head-art">
          <Hose short />
        </div>
      ) : (
        hero.art && <img alt="" className="head-art" height={180} src={hero.art} width={320} />
      )}
    </div>
  </section>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <PageHead hero={page.hero} home={home} />
    <RenderBlocks blocks={page.layout} />
  </>
)
