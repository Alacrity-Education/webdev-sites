import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Landscape } from './Scenes'

const Text: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <>
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </>
)

/** The home page opens with the title in the sky of a drawn landscape; the other pages with plain text. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) =>
  hero.scenes ? (
    <section className="hero hero-home">
      <div className="wrap">
        <Text hero={hero} />
      </div>
      <Landscape scenes={hero.scenes} />
    </section>
  ) : (
    <div className="hero">
      <Text hero={hero} />
    </div>
  )
