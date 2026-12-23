import React from 'react'
import { getClinic } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'
import { Week } from './Week'

export const Hero: React.FC<{ hero: HeroData }> = async ({ hero }) => {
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
  if (!hero.image) return <div className="page-head">{text}</div>
  const { hours } = await getClinic()
  return (
    <section className="hero">
      <div className="wrap hero-row">
        <div className="hero-text">
          {text}
          <section aria-labelledby="program" className="hero-week">
            <h2 id="program">Program</h2>
            <Week hours={hours} />
            <p className="small">Sunați înainte de a veni, ca să confirmați programul.</p>
          </section>
        </div>
        <Picture className="hero-photo" eager media={hero.image} sizes="(min-width: 60rem) 36rem, 100vw" />
      </div>
    </section>
  )
}
