import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/**
 * First screen. On the home page the title stands in the sky of a wide photo of the field and the
 * buttons on the plants below; the other pages have the title alone on a flat olive bar.
 */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const text = (
    <>
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
    </>
  )
  return home ? (
    <section className="hero-home">
      {hero.image && <Picture focus={hero.focus} media={hero.image} priority />}
      <div className="hero-sky">{text}</div>
      <Buttons actions={hero.actions} />
    </section>
  ) : (
    <section className="hero-bar">
      <div className="wrap">
        {text}
        <Buttons actions={hero.actions} />
      </div>
    </section>
  )
}
