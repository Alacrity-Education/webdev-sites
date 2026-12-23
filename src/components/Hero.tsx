import React from 'react'
import { getClinic } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { tel } from '@/utilities/phone'
import { Heart } from './Heart'
import { Buttons, joined } from './Md'
import { Picture } from './Picture'

/** Front page: the title, the phone numbers and the heart, which stands on the panel's lower edge. Other pages: the title, with a small photo if there is one. */
export const Hero: React.FC<{ hero: HeroData }> = async ({ hero }) => {
  const text = (
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} />
    </div>
  )
  if (!hero.front)
    return (
      <section className="page-head">
        <div className={hero.image ? 'wrap with-photo' : 'wrap'}>
          {text}
          {hero.image && <Picture className="photo" media={hero.image} />}
        </div>
      </section>
    )
  const { contact } = await getClinic()
  return (
    <section className="hero">
      <div className="wrap">
        {text}
        <p className="hero-phones">
          Alte numere:{' '}
          {contact.phones.slice(1).map((n) => (
            <a href={tel(n)} key={n}>
              {n}
            </a>
          ))}
        </p>
        <Heart className="hero-heart" />
      </div>
    </section>
  )
}
