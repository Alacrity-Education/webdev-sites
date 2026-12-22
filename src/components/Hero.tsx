import React from 'react'
import { getClinic } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Phones } from './Place'
import { WeekHours } from './WeekHours'

export const Hero: React.FC<{ hero: HeroData }> = async ({ hero }) => {
  const { contact, hours, official } = await getClinic()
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
          {/* The dog and the cat of the clinic's own site, standing on the panel with the hours. */}
          <img alt="" height="1600" src="/caine-si-pisica.svg" width="3120" />
          <div className="counter-panel">
            <h2>Program</h2>
            <WeekHours hours={hours} />
            <p className="caution">
              Program preluat de pe {official.label}, unde apare fără dată. <strong>Sunați înainte de a veni.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
