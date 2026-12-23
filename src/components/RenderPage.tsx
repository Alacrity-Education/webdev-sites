import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Header, first screen, blocks. On the home page the speed lines of the logo run into the title, as they run into its letters. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout, slug } }) => (
  <>
    <Header />
    <main id="content">
      <section className={slug === 'home' ? 'head head-home' : 'head'}>
        {hero.image && <Picture media={hero.image} priority sizes="(max-width: 48rem) 170vw, 100vw" />}
        <div className="head-band">
          <div className="wrap">
            {slug === 'home' && <span aria-hidden="true" className="lines" />}
            <h1>{joined(hero.title)}</h1>
            <div className="stack">
              {hero.lead && (
                <p className="lead">
                  <Md>{hero.lead}</Md>
                </p>
              )}
              <Buttons actions={hero.actions} />
            </div>
          </div>
        </div>
      </section>
      <RenderBlocks blocks={layout} />
    </main>
  </>
)
