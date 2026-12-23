import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** Sizes of the drawings in public/. */
const SIZE = { camera: [460, 382], vitrina: [430, 318], clima: [480, 330], servire: [390, 204] } as const

/** Top of a page: a shop wall with the title on it and, standing on the floor line, the equipment the
 *  company installs. The front page shows the whole wall, the other pages one piece of it. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const text = (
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
  if (home)
    return (
      <section className="hero hero-home">
        <div className="wrap">{text}</div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Desen: o cameră frigorifică, o vitrină cu rafturi și o vitrină de servire, sub un aparat de aer condiționat."
          className="shop"
          height={390}
          src="/magazin.svg"
          width={1440}
        />
      </section>
    )
  const [width, height] = hero.drawing ? SIZE[hero.drawing] : [0, 0]
  return (
    <section className="hero">
      <div className="wrap hero-row">
        {text}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {hero.drawing && (
          <img
            alt=""
            height={height}
            src={`/${hero.drawing}.svg`}
            style={{ '--w': `${width}px`, '--ratio': width / height } as React.CSSProperties}
            width={width}
          />
        )}
      </div>
    </section>
  )
}
