import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'

/** The street seen from above: rows of ground-floor units, one of them filled. */
export const Street = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="" className="street" height={460} src="/plan.svg" width={2000} />
)

/** Header, first screen, blocks. The home page opens on the plan of a street. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout, slug } }) => (
  <>
    <Header />
    <main id="content">
      <section className={slug === 'home' ? 'head head-home' : 'head'}>
        <div className="wrap head-text">
          <h1>{joined(hero.title)}</h1>
          <div>
            {hero.lead && (
              <p className="lead">
                <Md>{hero.lead}</Md>
              </p>
            )}
            {hero.note && (
              <p className="head-note">
                <Md>{hero.note}</Md>
              </p>
            )}
            <Buttons actions={hero.actions} />
          </div>
        </div>
        {slug === 'home' && <Street />}
      </section>
      <RenderBlocks blocks={layout} />
    </main>
  </>
)
