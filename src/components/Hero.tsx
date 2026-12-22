import React from 'react'
import { getLab } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined } from './Md'
import { Address, directions } from './Place'
import { WeekHours } from './WeekHours'

/** Front page: the title on the clinic's blue, beside a card with the building, the address and the hours. */
export const Hero: React.FC<{ hero: HeroData }> = async ({ hero }) => {
  const { address, hours, unknown } = await getLab()
  const text = (
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} />
    </div>
  )
  if (!hero.image)
    return (
      <section className="page-head">
        <div className="wrap">{text}</div>
      </section>
    )
  const { alt, height, url, width } = hero.image
  return (
    <section className="hero">
      <div className="wrap">
        {text}
        <div className="find">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={alt} height={height} src={url} width={width} />
          <div className="find-text">
            <h2>Adresă și program</h2>
            <Address address={address} />
            <WeekHours hours={hours} unknown={unknown} />
            <p>
              <A href={directions(address)}>Traseu pe hartă</A>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
