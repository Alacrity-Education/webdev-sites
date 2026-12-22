import React from 'react'
import { getClinic } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined } from './Md'
import { PhoneIcon } from './Phone'
import { Address } from './Place'
import { WeekHours } from './WeekHours'
import { tel } from '@/utilities/phone'

/** Inner pages: title, a line of text and a trail of paw prints. */
export const PageHead: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className="page-head">
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} />
    </div>
  </section>
)

/** Front page: phone numbers beside the opening hours, on a board held by a dog and a cat. */
export const HomeHero: React.FC<{ hero: HeroData }> = async ({ hero }) => {
  const { address, contact, hours, map } = await getClinic()
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <p className="call">
            {[contact.phone, contact.phone2].map((p, i) => (
              <a className={i ? 'btn btn-line' : 'btn'} href={tel(p)} key={p}>
                <PhoneIcon />
                <span className="sr">Sunați la </span>
                {p}
              </a>
            ))}
          </p>
        </div>
        <div className="board">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={270} src="/caine-si-pisica.svg" width={520} />
          <div className="board-text">
            <h2>Program clinică</h2>
            <WeekHours hours={hours} />
            <div className="board-place">
              <Address lines={address} />
              <A href={map}>Caută pe hartă</A>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
