import React from 'react'
import type { Lang } from '@/i18n'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Cab, Car, Wheel } from './Vehicles'

/** On the front page the title stands on the trailer of a truck; on other pages a single wheel stands on the road. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => {
  const text = (
    <>
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} lang={lang} />
    </>
  )
  return hero.truck ? (
    <section className="hero">
      <div className="convoy">
        <div className="trailer">
          <div className="trailer-side">{text}</div>
          <div className="axles">
            <Wheel />
            <Wheel />
            <Wheel />
            <Wheel className="wheel wheel-drive" />
          </div>
        </div>
        <Cab />
        <Car />
      </div>
      <div className="road" />
    </section>
  ) : (
    <section className="page-head">
      <div className="wrap">
        <div className="page-title">{text}</div>
        <Wheel className="wheel big-wheel" />
      </div>
    </section>
  )
}
