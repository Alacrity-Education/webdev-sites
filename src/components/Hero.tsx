import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'
import { Roof } from './Roof'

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

/** Front page: a photo across the screen, with the title on a navy area that has the logo's roof line. */
async function HomeHero({ hero }: { hero: HeroData }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="hero-home">
      <Picture focus={hero.focus} media={hero.image!} priority sizes="(max-width: 800px) 230vw, 100vw" />
      <div className="wrap hero-row">
        <div className="hero-panel">
          <Roof />
          <div className="hero-text">
            <Text hero={hero} />
          </div>
        </div>
        <address className="hero-contact">
          <p>
            <span>Telefon/fax</span>
            <a href={c.phone.href}>{c.phone.label}</a>
          </p>
          <p>
            <span>Sediu</span>
            {c.address.map((l) => (
              <span key={l}>{joined(l)}</span>
            ))}
          </p>
        </address>
      </div>
    </section>
  )
}

export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home && hero.image ? (
    <HomeHero hero={hero} />
  ) : (
    <section className="hero">
      <div className={`wrap${hero.image ? ' hero-split' : ''}`}>
        <div>
          <Text hero={hero} />
        </div>
        {hero.image && (
          <figure>
            <Picture focus={hero.focus} media={hero.image} priority sizes="(max-width: 896px) 100vw, 600px" />
            {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
