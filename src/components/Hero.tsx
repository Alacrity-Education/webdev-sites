import React from 'react'
import type { Hero as HeroData } from '@/types'
import { RoofHero } from '@/site/RoofHero'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page: the drawn roof on the home page, a product photo or only text elsewhere. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
  const text = (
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
  if (hero.roof) return <RoofHero>{text}</RoofHero>
  return (
    <section className="hero">
      <div className={`wrap${hero.image ? ' hero-photo' : ''}`}>
        <div className="hero-text">{text}</div>
        {hero.image && <Picture media={hero.image} priority />}
      </div>
    </section>
  )
}
