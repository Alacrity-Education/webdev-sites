import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. On the home page the photo stands on the blue floor of the next section;
 *  the other pages have a blue bar, with the letter of the product domain if there is one. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : 'hero-bar'}`}>
    <div className="wrap hero-row">
      {hero.letter && (
        <span aria-hidden="true" className="tilt tilt-big">
          {hero.letter}
        </span>
      )}
      <div className="hero-text">
        {hero.letter && (
          <p className="up">
            <Link href="/produse">Toate produsele</Link>
          </p>
        )}
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.image && <Picture className="hero-photo" media={hero.image} priority />}
    </div>
  </section>
)
