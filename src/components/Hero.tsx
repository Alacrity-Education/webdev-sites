import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Plan } from './Plan'

/** Top of a page. On the front page the title stands in one of the rooms of the plan. */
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
  if (!home) return <section className="hero"><div className="wrap">{text}</div></section>
  return (
    <section className="hero-home">
      <div className="wrap">
        <div className="plan-frame">
          {text}
          <Plan />
        </div>
      </div>
    </section>
  )
}
