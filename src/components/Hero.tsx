import React from 'react'
import { getGlobal } from '@/data/site'
import type { Hero as HeroData, Sorts } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'
import { SortArt } from './SortArt'

const Text: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <div className="hero-text">
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </div>
)

/** First screen of the inner pages. The photos are 460 px wide, so they stand beside the text at that size. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero wrap ${hero.image ? 'hero-photo' : 'hero-plain'}`}>
    <Text hero={hero} />
    {hero.image && (
      <figure className="hero-image">
        <Picture media={hero.image} priority />
        {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
      </figure>
    )}
  </section>
)

/** First screen of the home page: the river sorts drawn to scale, lying on the road from the logo. */
export async function HomeHero({ hero }: { hero: HeroData }) {
  const river = (await getGlobal<Sorts>('sorts')).groups[0]!
  return (
    <section className="hero hero-home">
      <div className="wrap">
        <Text hero={hero} />
      </div>
      <figure>
        <ul aria-label={river.title} className="wrap heaps">
          {river.items
            .filter((s) => s.art)
            .map((s) => (
              <li key={s.name + s.size}>
                <span className="heap">
                  <SortArt art={s.art!} />
                </span>
                <span className="heap-label">
                  <strong>{s.name}</strong> {s.size}
                </span>
              </li>
            ))}
        </ul>
        <figcaption>
          <div className="wrap">Sorturi de râu, după lista din 2012. Desene orientative. Confirmați la telefon sortul, dimensiunea și disponibilitatea.</div>
        </figcaption>
      </figure>
    </section>
  )
}
