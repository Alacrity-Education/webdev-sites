import React from 'react'
import { getFoils } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { DoorStreet } from './DoorStreet'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Lead: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </>
)

/** First screen of the front page: the title over a row of the company's own door models. */
export async function HomeHero({ hero }: { hero: HeroData }) {
  return (
    <section className="hero-home">
      <div className="wrap hero-home-text">
        <h1>{joined(hero.title)}</h1>
        <div>
          <Lead hero={hero} />
        </div>
      </div>
      <DoorStreet foils={(await getFoils()).filter((f) => f.ro)} />
    </section>
  )
}

export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero wrap ${hero.image ? 'split' : 'hero-plain'}`}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      <Lead hero={hero} />
      {hero.links && (
        <ul className="page-links">
          {hero.links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
    {hero.image && (
      <figure>
        <Picture media={hero.image} priority />
      </figure>
    )}
  </section>
)
