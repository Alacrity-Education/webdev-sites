import React from 'react'
import { getClinic } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'

/** Front page: the clinic's building beside a panel in its colour. Other pages: a plain heading. */
export const Hero: React.FC<{ hero: HeroData; above?: React.ReactNode; below?: React.ReactNode }> = async ({ hero, above, below }) => {
  if (!hero.image)
    return (
      <div className="page-head">
        <div className="wrap">
          {above}
          <h1>{joined(hero.title)}</h1>
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={hero.actions} />
          {below}
        </div>
      </div>
    )
  const { contact } = await getClinic()
  return (
    <section className="hero">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={hero.image.alt} fetchPriority="high" height={hero.image.height} src={hero.image.url} width={hero.image.width} />
      <div className="hero-panel">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
        <p className="hero-facts">
          <span className="line">{contact.address.join(', ')}</span>
          <span className="line">{contact.hours}</span>
        </p>
      </div>
    </section>
  )
}
