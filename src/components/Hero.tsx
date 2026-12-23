import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Van } from './Van'

/** Front page: the title beside a drawing of the ambulance, which stands on the lower edge. Other pages: the title alone. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
  const text = (
    <>
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      {hero.drawing && (
        <p className="urgent">
          În caz de urgență, sunați la <a href="tel:112">112</a>.
        </p>
      )}
      <Buttons actions={hero.actions} />
    </>
  )
  if (!hero.drawing)
    return (
      <section className="page-head">
        <div className="wrap">{text}</div>
      </section>
    )
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-text">{text}</div>
        <Van className="hero-van" />
      </div>
    </section>
  )
}
