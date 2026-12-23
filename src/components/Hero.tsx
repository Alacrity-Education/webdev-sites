import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Drawing } from './Drawing'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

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

/** First screen of the front page: the photo across the whole width, a red panel standing on it,
 *  and the product groups beside the panel, in the order of the menu. */
export const HomeHero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className="hero-home">
    <Picture className="hero-photo" focus={hero.focus} media={hero.image!} priority />
    <div className="wrap">
      <Text hero={hero} />
      <ul className="groups">
        {hero.groups!.map((g) => (
          <li key={g.href}>
            <A className="group" href={g.href}>
              <Drawing name={g.drawing} />
              <span>
                <strong>{g.title}</strong>
                {g.text && <span className="group-text">{joined(g.text)}</span>}
              </span>
            </A>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className="hero wrap">
    <Text hero={hero} />
  </section>
)
