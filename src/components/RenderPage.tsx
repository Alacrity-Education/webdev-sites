import React from 'react'
import { getCategories, getListings } from '@/data/site'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { zonesOf } from './filters'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'
import { Search } from './Search'
import { PhotoTower, Tower } from './Tower'

/** The front page opens with the search beside the logo's tower. */
const First = async ({ hero }: { hero: Page['hero'] }) => {
  const { lists } = getListings()
  const zones = (key: string) => zonesOf(lists[key]!).map(([z]) => z)
  const kinds = (await getCategories()).map(({ key, slug, label }) => ({
    key,
    slug,
    label,
    zones: { v: zones(`${key}/de_vanzare`), i: zones(`${key}/de_inchiriat`) },
  }))
  return (
    <section className="first">
      <div className="wrap">
        <div>
          <h1>{joined(hero.title)}</h1>
          <p className="lead">
            <Md>{hero.lead!}</Md>
          </p>
          <Search kinds={kinds} />
        </div>
        <PhotoTower />
      </div>
    </section>
  )
}

export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout, slug } }) => (
  <>
    <Header />
    <main id="content">
      {slug === 'home' ? (
        <First hero={hero} />
      ) : (
        <section className={slug.startsWith('oferte/') ? 'head head-offer' : 'head'}>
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
            <Tower />
          </div>
        </section>
      )}
      <RenderBlocks blocks={layout} />
    </main>
  </>
)
