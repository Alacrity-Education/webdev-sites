import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Scene } from './Scene'

const Text: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <>
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </>
)

/** Front page: the drawing of a hall under construction, standing on a green band with the contact details. */
async function HomeHero({ hero }: { hero: HeroData }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <>
      <section className="hero-home">
        <div className="wrap">
          <div className="hero-text">
            <Text hero={hero} />
          </div>
        </div>
        <Scene />
      </section>
      <address className="ground">
        <div className="wrap">
          <p>
            <span>Telefon</span>
            <a href={c.phone.href}>{c.phone.label}</a>
          </p>
          <p>
            <span>E-mail</span>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          <p>
            <span>Adresă</span>
            {joined(c.address.join(', '))}
          </p>
        </div>
      </address>
    </>
  )
}

export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home ? (
    <HomeHero hero={hero} />
  ) : (
    <section className="hero">
      <div className="wrap">
        <Text hero={hero} />
      </div>
    </section>
  )
