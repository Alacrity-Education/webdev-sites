import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'
import { Street } from './Street'

/** Header, first screen, blocks. The home page opens on the street drawing, the others on its tiled eave. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout, slug } }) => (
  <>
    <Header />
    <main id="content">
      <section className={slug === 'home' ? 'head head-home' : 'head'}>
        <div className="wrap">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
          {hero.note && (
            <p className="note">
              <Md>{hero.note}</Md>
            </p>
          )}
        </div>
        {slug === 'home' ? <Street /> : <div aria-hidden="true" className="eave" />}
      </section>
      <RenderBlocks blocks={layout} />
    </main>
  </>
)
