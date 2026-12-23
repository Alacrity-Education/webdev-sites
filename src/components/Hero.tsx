import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Title on the green of the header. On the home page a shelf of products stands under it, each with its label on the shelf's edge. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.shelf ? 'hero hero-home' : 'hero'}>
    <div className="wrap hero-row">
      <div>
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
      </div>
      <Buttons actions={hero.actions} />
    </div>
    {hero.shelf && (
      <ul className="shelf">
        {hero.shelf.map((s) => (
          <li key={s.label}>
            <A href={s.href}>
              <span className="shelf-photo">
                <Picture focus={s.focus} media={{ ...s.image, alt: '' }} priority />
              </span>
              <span className="shelf-edge">
                <span className="tag">{s.label}</span>
              </span>
            </A>
          </li>
        ))}
      </ul>
    )}
  </section>
)
