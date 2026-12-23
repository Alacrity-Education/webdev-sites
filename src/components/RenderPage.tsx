import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Header, first screen, blocks. The photo ends in a fluted column, the first letter of the logo. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout } }) => (
  <>
    <Header />
    <main id="content">
      <section className={hero.image ? 'head head-photo' : 'head'}>
        <div className="wrap">
          {hero.image && (
            <div className="head-image">
              <Picture media={hero.image} priority />
              {hero.image.caption && <p className="photo-note">{hero.image.caption}</p>}
            </div>
          )}
          <div className="head-text">
            <h1>{joined(hero.title)}</h1>
            {hero.lead && (
              <p className="lead">
                <Md>{hero.lead}</Md>
              </p>
            )}
            {hero.status && (
              <p className="status">
                <Md>{hero.status}</Md>
              </p>
            )}
            <Buttons actions={hero.actions} />
          </div>
        </div>
      </section>
      <RenderBlocks blocks={layout} />
    </main>
  </>
)
