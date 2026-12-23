import Link from 'next/link'
import React from 'react'
import { getCategories } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Vehicle, type VehicleKind } from './Vehicle'

const LINE_UP: VehicleKind[] = ['direct-drive', 'camion', 'semiremorca']

/** First screen. On the home page three vehicles stand on the road, each a link to its units. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = async ({ hero, home }) => {
  const categories = home ? await getCategories() : []
  return (
    <section className={`hero ${home ? 'hero-home' : 'hero-bar'}`}>
      <div className="wrap hero-row">
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
        {hero.vehicle && <Vehicle id="titlu" kind={hero.vehicle} />}
      </div>
      {home && (
        <ul className="road wrap">
          {LINE_UP.map((slug) => {
            const c = categories.find((x) => x.slug === slug)!
            return (
              <li key={slug}>
                <Link href={`/produse/${slug}`}>
                  <Vehicle id={`drum-${slug}`} kind={slug} />
                  <span className="road-text">
                    <strong>{c.title}</strong>
                    <span>{joined(c.short)}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
