import React from 'react'
import { getGlobal } from '@/data/site'
import type { Crane, Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Reach } from './Reach'

const Text: React.FC<{ hero: HeroData }> = ({ hero }) => (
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

/** First screen. On the front page: one crane, drawn to scale from the published data, on the logo's yellow. */
export async function Hero({ hero, home }: { hero: HeroData; home?: boolean }) {
  if (!home || !hero.crane)
    return (
      <section className="hero wrap">
        <Text hero={hero} />
      </section>
    )
  const crane = (await getGlobal<{ items: Crane[] }>('cranes')).items.find((c) => c.id === hero.crane)!
  return (
    <section className="hero-home">
      <div className="wrap hero-grid">
        <Text hero={hero} />
        <Reach crane={crane} title={hero.drawing!} />
      </div>
      {hero.caption && (
        <p className="hero-note wrap">
          <Md>{hero.caption}</Md>
        </p>
      )}
    </section>
  )
}
