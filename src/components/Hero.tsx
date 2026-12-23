import React from 'react'
import { getClinic } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Phones } from './Place'
import { WeekHours } from './WeekHours'

export const Hero: React.FC<{ hero: HeroData }> = async ({ hero }) => {
  const { contact, hours } = await getClinic()
  if (!hero.front)
    return (
      <section className="page-head">
        <div className="wrap">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={hero.actions} />
        </div>
      </section>
    )
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          <p className="lead">{joined(hero.lead!)}</p>
          <p className="hero-phones">
            <span className="sr">Telefon: </span>
            <Phones contact={contact} />
          </p>
        </div>
        <div className="counter">
          <h2>Program</h2>
          <WeekHours hours={hours} />
          <p className="caution">
            <strong>Sunați înainte de a veni.</strong>
          </p>
        </div>
      </div>
      {/* The cat and the dog stand at the two ends of the band, as in the header of the clinic's own site. */}
      <img alt="" className="pet pet-cat" height="1600" src="/pisica.svg" width="1320" />
      <img alt="" className="pet pet-dog" height="1600" src="/caine.svg" width="1404" />
    </section>
  )
}
