import React from 'react'
import type { Hero as HeroData } from '@/types'
import { PhoneIcon } from './Icons'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. Home: red panel with the phone number beside the photo. Other pages: title on the pale tint, photo beside it if there is one. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.phone ? 'hero-home' : 'hero-page'}${hero.photo ? ' has-photo' : ''}`}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      {hero.phone && (
        <a className="hero-phone" href={hero.phone.href}>
          <span>{hero.phone.label}</span>
          <strong>
            <PhoneIcon />
            {hero.phone.number}
          </strong>
        </a>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.photo && (
      <div className="hero-photo">
        <Picture media={hero.photo} priority />
      </div>
    )}
  </section>
)
