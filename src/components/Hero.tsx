import React from 'react'
import type { Action, Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'

/** The top of every page. `trail` is the way back up. */
export const Hero: React.FC<{ hero: HeroData; trail?: Action[] }> = ({ hero, trail }) => (
  <section className="hero wrap">
    {trail && <Trail items={trail} />}
    <h1>{joined(hero.title)}</h1>
    <div className="hero-side">
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
  </section>
)

/** Three products of the catalogue, cut out: file, width, height. */
const PACKS: [string, number, number][] = [
  ['vopsele', 321, 218],
  ['plante', 180, 305],
  ['foc', 300, 284],
]

/** First screen of the home page: the two colours of the logo, the words on its green and three products on its cream. */
export const HomeHero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className="home-hero">
    <div className="home-hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    <div className="home-hero-packs">
      {PACKS.map(([file, width, height]) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt=""
          fetchPriority="high"
          height={height}
          key={file}
          src={`/images/deschidere/${file}.webp`}
          width={width}
        />
      ))}
    </div>
  </section>
)

export const Trail: React.FC<{ items: Action[] }> = ({ items }) => (
  <nav aria-label="Unde vă aflați" className="trail">
    <ol>
      {items.map((t) => (
        <li key={t.href}>
          <A href={t.href}>{t.label}</A>
        </li>
      ))}
    </ol>
  </nav>
)
