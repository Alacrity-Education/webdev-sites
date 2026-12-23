import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Cutaway, CutawayLegend } from './Cutaway'
import { A, Buttons, joined, Md } from './Md'

/** First screen. The front page shows a drawing of the door cut open. */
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
      <div className="wrap hero-grid">
        {text}
        <Cutaway />
        <CutawayLegend source={hero.source} />
      </div>
    </section>
  )
}
