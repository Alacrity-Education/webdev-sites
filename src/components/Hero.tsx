import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { WindowSection } from './WindowSection'

/** First screen. On the front page the title stands on the sill of a window cut through. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const text = (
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
  if (!home) return <section className="hero wrap">{text}</section>
  return (
    <section className="hero-home">
      <div className="scene">
        {text}
        <WindowSection />
      </div>
    </section>
  )
}
