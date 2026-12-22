import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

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

/** Front page: the tower of the logo stands on a navy strip that carries the contact details. */
async function HomeHero({ hero }: { hero: HeroData }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="hero-home">
      <div className="wrap hero-row">
        <div className="hero-text">
          <Text hero={hero} />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="tower" fetchPriority="high" height={1200} src="/turn.svg" width={1104} />
      </div>
      <div className="ground">
        <address className="wrap">
          <p>
            <span>Sediu</span> {joined(c.address.join(', '))}
          </p>
          <p>
            <span>Telefon/fax</span> <a href={c.phone.href}>{c.phone.label}</a>
          </p>
          <p>
            <span>E-mail</span> <a href={c.email.href}>{c.email.label}</a>
          </p>
        </address>
      </div>
    </section>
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
