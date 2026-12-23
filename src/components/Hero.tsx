import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { StationArt } from './StationArt'

/** First screen. On the home page six drawings stand below the title, joined by one pipe; each leads to its use. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.stations ? 'hero hero-home' : 'hero hero-page'}>
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      <div>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {hero.stations && (
      <nav aria-label="Aplicații FINEAMIN" className="stations">
        <ul className="wrap">
          {hero.stations.map((s) => (
            <li key={s.art}>
              <Link href={s.href}>
                <StationArt art={s.art} />
                <span aria-hidden="true" className="node" />
                <span className="station-label">{joined(s.label)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    )}
  </section>
)
