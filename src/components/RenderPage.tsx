import React from 'react'
import type { Page } from '@/types'
import { Arcs } from './Arcs'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Header, first screen, blocks. On the home page the logo's crescents rise over the edge of the photo. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout, slug } }) => {
  const home = slug === 'home'
  return (
    <>
      <Header />
      <main id="content">
        <section className={home ? 'first' : hero.image ? 'head head-photo' : 'head'}>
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
            {home && <Arcs className="first-arcs" />}
            {!home && hero.image && <Picture media={hero.image} priority sizes="(min-width: 58rem) 40rem, 100vw" />}
          </div>
          {home && <Picture media={hero.image!} priority sizes="100vw" />}
        </section>
        <RenderBlocks blocks={layout} />
      </main>
    </>
  )
}
