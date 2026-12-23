import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/* Four parallel pipes bend twice and draw the S of the logo. One unit is the distance between two pipes.
   They come in from the right edge, turn left at (0, TOP), turn back at (BOTTOM_X, 0) and leave through the list. */
const RADII = [0.7, 1.7, 2.7, 3.7]
const BOTTOM_X = 0.55
const TOP = -(RADII[0]! + RADII[3]!)
const FAR = 60

/** `i` counts the rows of the list from the top, so the first pipe has the tightest lower bend. */
const pipePath = (i: number) => {
  const low = RADII[i]!
  const high = RADII[3 - i]!
  return `M${FAR} ${TOP - high}H0A${high} ${high} 0 0 0 0 ${TOP + high}H${BOTTOM_X}A${low} ${low} 0 0 1 ${BOTTOM_X} ${low}H${-FAR}`
}

/** Narrow screens have room for the lower bend only: in from the left edge and back through the list. */
const bendPath = (i: number) => {
  const low = RADII[i]!
  return `M${-FAR} ${-low}H${BOTTOM_X}A${low} ${low} 0 0 1 ${BOTTOM_X} ${low}H${-FAR}`
}

/** First screen of every page. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.pipes ? 'hero-home' : 'hero-plain'}`}>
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
      {hero.pipes && (
        <div className="pipes">
          <svg aria-hidden="true" className="pipes-s" viewBox="-4 -8.6 8.6 12.8">
            {hero.pipes.map((p, i) => (
              <g className={`pipe-${p.pipe}`} key={p.pipe}>
                <path className="pipe-full" d={pipePath(i)} />
                <path className="pipe-bend" d={bendPath(i)} />
              </g>
            ))}
          </svg>
          <ul>
            {hero.pipes.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>{p.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </section>
)
