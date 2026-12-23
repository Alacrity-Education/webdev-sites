import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'
import { Skyline, TileDrawing } from './Skyline'

/** Header, first screen, blocks. The home page shows the whole street; the others show their own piece of it. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout, slug } }) => (
  <>
    <Header />
    <main id="content">
      {slug === 'home' ? (
        <section className="first">
          <div className="wrap first-text">
            <h1>{joined(hero.title)}</h1>
            <div>
              <p className="lead">
                <Md>{hero.lead!}</Md>
              </p>
              <Buttons actions={hero.actions} />
            </div>
          </div>
          <div className="ground">
            <Skyline items={hero.skyline!} />
          </div>
        </section>
      ) : (
        <section className="head">
          <div className="wrap">
            <div className="head-text">
              <h1>{joined(hero.title)}</h1>
              {hero.lead && (
                <p className="lead">
                  <Md>{hero.lead}</Md>
                </p>
              )}
              <Buttons actions={hero.actions} />
            </div>
            {hero.tile && <TileDrawing tile={hero.tile} />}
          </div>
        </section>
      )}
      <RenderBlocks blocks={layout} />
    </main>
  </>
)
