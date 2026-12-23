import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Title of the page. On the home page the nine covers of the magazine stand under it, each a link to its number. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.shelf ? 'hero hero-home' : 'hero'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.shelf && (
        <ul className="shelf">
          {hero.shelf.map((s) => (
            <li key={s.n}>
              <Link href={s.href}>
                <Picture media={s.cover} priority />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  </section>
)
