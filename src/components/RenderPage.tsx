import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Header, a yellow first screen (with the building beside it on the front page), then the blocks. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout } }) => (
  <>
    <Header />
    <main id="content">
      <section className={hero.image ? 'head head-photo' : 'head'}>
        <div className="head-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
        {hero.image && (
          <figure className="head-figure">
            <Picture media={hero.image} priority sizes="(min-width: 60rem) 56vw, 100vw" />
            {hero.image.caption && <figcaption>{hero.image.caption}</figcaption>}
          </figure>
        )}
      </section>
      <RenderBlocks blocks={layout} />
    </main>
  </>
)
