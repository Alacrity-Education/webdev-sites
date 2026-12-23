import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Header, first screen, blocks. On the home page the title stands on a pale ground and the building fills the right half. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout } }) => (
  <>
    <Header />
    <main id="content">
      <section className={hero.image ? 'hero' : 'head'}>
        {hero.image && (
          <figure>
            <Picture media={hero.image} priority sizes="(min-width: 60rem) 50vw, 100vw" />
            {hero.note && <figcaption>{hero.note}</figcaption>}
          </figure>
        )}
        <div className={hero.image ? 'hero-text' : 'wrap'}>
          <h1>{joined(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
      </section>
      <RenderBlocks blocks={layout} />
    </main>
  </>
)
