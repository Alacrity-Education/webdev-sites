import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** A triangle of the logo with a keyhole. */
const Triangle: React.FC<{ x: number; base: number; className: string }> = ({ x, base, className }) => {
  const s = base / 100
  return (
    <g transform={`translate(${x} ${420 - 86 * s}) scale(${s})`}>
      <path className={className} d="M50 0 100 86H0z" />
      <path d="M50 43a8.5 8.5 0 0 1 4.6 15.6L58.5 74h-17l3.9-15.4A8.5 8.5 0 0 1 50 43z" fill="#fff" />
    </g>
  )
}

/** Top of a page. The front page stands the two triangles of the logo on a ground line:
 *  the small one for homes and shops, the large one for banks and industry. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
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
      {home && hero.objectives && (
        <div className="objectives">
          <svg aria-hidden="true" viewBox="0 0 770 420">
            <Triangle base={260} className="fill-red" x={0} />
            <Triangle base={488} className="fill-green" x={282} />
          </svg>
          <div className="objectives-text">
            {hero.objectives.map((o) => (
              <div key={o.title}>
                <h2>{joined(o.title)}</h2>
                <ul>
                  {o.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  </section>
)
