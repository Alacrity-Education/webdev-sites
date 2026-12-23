import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Lines } from './Lines'
import { joined, Md } from './Md'
import { Picture } from './Picture'

/** Header, first screen, blocks. Orange marks the numbers to call on every first screen. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout, slug } }) => (
  <>
    <Header />
    <main id="content">
      {slug === 'home' ? (
        <section className="first">
          <Picture media={hero.image!} priority />
          <div className="first-text">
            <h1>{joined(hero.title)}</h1>
            <p className="lead">{joined(hero.lead!)}</p>
            <Lines ids={hero.lines} />
          </div>
        </section>
      ) : (
        <section className={hero.image ? 'head head-photo' : 'head'}>
          <div className="wrap">
            <div className="head-text">
              <h1>{joined(hero.title)}</h1>
              {hero.lead && (
                <p className="lead">
                  <Md>{hero.lead}</Md>
                </p>
              )}
            </div>
            <div className="head-lines">
              <Lines ids={hero.lines} />
            </div>
            {hero.image && <Picture media={hero.image} priority />}
          </div>
        </section>
      )}
      <RenderBlocks blocks={layout} />
    </main>
  </>
)
