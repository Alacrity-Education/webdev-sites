import React from 'react'
import Link from 'next/link'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Part } from './Parts'

/** First screen. The home page has a shelf of parts, whose paper tags lead to the product groups;
 *  the other pages have a plain bar. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.shelf ? 'hero-home' : 'hero-bar'}`}>
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.shelf && (
      <nav aria-label="Grupe de produse" className="wrap">
        <ul className="shelf">
          {hero.shelf.map((s) => (
            <li key={s.href}>
              <Link href={s.href}>
                <Part name={s.drawing} />
                <span className="board" />
                <span className="tag">{s.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    )}
  </section>
)
