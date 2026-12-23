import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** Front page: the logo's red, its rammer and the two phone numbers. */
const HomeHero: React.FC<{ hero: HeroData }> = async ({ hero }) => {
  const { phones } = await getGlobal<Contact>('contact')
  return (
    <section className="hero-home">
      <div className="wrap">
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && <p className="lead">{hero.lead}</p>}
          <ul className="numbers">
            {phones.map((p) => (
              <li key={p.href}>
                <a href={p.href}>
                  <span>{p.name}</span> {p.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="mark" height={602} src="/mai.svg" width={494} />
      </div>
    </section>
  )
}

/** Inner pages: the title between two red rules, as on the banners of the company's own site. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home ? (
    <HomeHero hero={hero} />
  ) : (
    <section className="hero wrap">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </section>
  )
