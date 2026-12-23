import React from 'react'
import { getContact } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Text: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <div className="hero-text">
    {hero.back && (
      <p className="back">
        <A href={hero.back.href}>{hero.back.label}</A>
      </p>
    )}
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </div>
)

/** First screen of the front page: the text beside one arched window, both standing on a "sill" with the two addresses. */
export async function HomeHero({ hero }: { hero: HeroData }) {
  const { factory, showroom } = await getContact()
  return (
    <section className="hero-home">
      <div className="wrap hero-window">
        <Text hero={hero} />
        <figure>
          <Picture focus={hero.focus} media={hero.image!} priority />
        </figure>
      </div>
      <div className="sill">
        <div className="wrap">
          {[showroom, factory].map((p) => (
            <p key={p.name}>
              <A href={p.page}>{p.name}</A>
              <span>{joined(p.address.slice(0, -1).concat('București').join(', '))}</span>
              <a href={p.phones[0]!.href}>{p.phones[0]!.label}</a>
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero wrap ${hero.image ? 'hero-photo' : 'hero-plain'}`}>
    <Text hero={hero} />
    {hero.image && (
      <figure>
        <Picture focus={hero.focus} media={hero.image} priority />
        {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
      </figure>
    )}
  </section>
)
