import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Drawing } from './Drawing'
import { Buttons, joined, Md } from './Md'

/** Narrow screens show the first four plants, medium ones six. */
const PLANTS = ['p-rasad', 'p-rosie', 'p-ridiche', 'p-salata', 'p-ardei', 'p-ceapa', 'p-vanata', 'p-patrunjel']

/**
 * First screen. On the home page the logo's ground line runs across the whole screen, with the
 * firm's crops above it and their roots below; on the other pages one plant stands on that line.
 */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const lead = hero.lead && (
    <p className="lead">
      <Md>{hero.lead}</Md>
    </p>
  )
  return home ? (
    <section className="hero-home">
      <div className="wrap hero-text">
        <h1>{joined(hero.title)}</h1>
        <div>
          {lead}
          <Buttons actions={hero.actions} />
        </div>
      </div>
      <div className="scene">
        {PLANTS.map((p) => (
          <Drawing key={p} name={p} />
        ))}
      </div>
    </section>
  ) : (
    <section className="hero-bar">
      <div className="wrap">
        <div className="hero-bar-text">
          <h1>{joined(hero.title)}</h1>
          {lead}
          <Buttons actions={hero.actions} />
        </div>
        {hero.plant && <Drawing className="hero-plant" cut name={hero.plant} />}
      </div>
    </section>
  )
}
