import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Art, View } from './Art'
import { A, Buttons, joined, Md } from './Md'

const Text: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <div className="hero-text">
    {hero.back && (
      <p className="back">
        <A href={hero.back.href}>{hero.back.label}</A>
      </p>
    )}
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </div>
)

/** First screen. The front page opens on the arched window of the logo, drawn large; inner pages have a small drawing. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home ? (
    <section className="hero-home">
      <Text hero={hero} />
      <View />
    </section>
  ) : (
    <section className={`hero wrap${hero.art ? ' hero-art' : ''}`}>
      <Text hero={hero} />
      {hero.art && <Art {...hero.art} />}
    </section>
  )
