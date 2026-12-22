import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** Front page: title beside a photo of the building, on the brand colour. Other pages: title only. */
export const Hero: React.FC<{ hero: HeroData; nav?: React.ReactNode }> = ({ hero, nav }) => (
  <section className={hero.image ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
        {hero.note && (
          <ul className="hero-note">
            {hero.note.map((n) => (
              <li key={n}>
                <Md>{n}</Md>
              </li>
            ))}
          </ul>
        )}
      </div>
      {hero.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt={hero.image.alt} className="hero-photo" fetchPriority="high" height={hero.image.height} src={hero.image.url} width={hero.image.width} />
      )}
      {nav}
    </div>
  </section>
)
