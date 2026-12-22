import React from 'react'
import { getFirm } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { tel } from '@/utilities/phone'
import { Buttons, joined } from './Md'
import { PhoneIcon } from './Phone'
import { Picture } from './Picture'

/** Inner pages: title and a line of text on the pale band. */
export const PageHead: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className="page-head">
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} />
    </div>
  </section>
)

/** Front page: what the company does and a real photograph. */
export const HomeHero: React.FC<{ hero: HeroData }> = async ({ hero }) => {
  const { contact } = await getFirm()
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <p className="actions">
          {hero.actions?.map((a) => (
            <a className="btn" href={a.href} key={a.href}>
              {a.label}
            </a>
          ))}
          <a className="btn btn-line" href={tel(contact.phone)}>
            <PhoneIcon />
            <span className="sr">Sunați la </span>
            {contact.phone}
          </a>
        </p>
      </div>
      {hero.photo && <Picture caption={hero.caption} className="hero-photo" eager photo={hero.photo} sizes="(min-width: 60rem) 52vw, 100vw" />}
    </section>
  )
}
