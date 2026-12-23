import Link from 'next/link'
import React from 'react'
import type { Action, Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Text: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <>
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </>
)

/** First screen. The home page is a tiled wall: the red tile of the logo, then one tile for each room,
 *  in the order of the company's own site. The published photos are 600 px wide, so none is shown larger. */
export const Hero: React.FC<{ hero: HeroData; trail?: Action[] }> = ({ hero, trail }) =>
  hero.tiles ? (
    <section className="wall">
      <div className="wall-text">
        <Text hero={hero} />
      </div>
      <ul className="wall-tiles">
        {hero.tiles.map((t) => (
          <li className={t.wide ? 'wide' : undefined} key={t.href}>
            <Link href={t.href}>
              <Picture focus={t.focus} media={t.image} priority />
              <span>{t.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  ) : (
    <section className="hero">
      <div className="wrap">
        {trail && trail.length > 0 && (
          <nav aria-label="Unde vă aflați" className="trail">
            <ol>
              {trail.map((t) => (
                <li key={t.href}>
                  <A href={t.href}>{t.label}</A>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Text hero={hero} />
      </div>
    </section>
  )
