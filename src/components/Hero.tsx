import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Text: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <div className="hero-text">
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </div>
)

const Photo: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <figure className="hero-image">
    <Picture focus={hero.focus} media={hero.image!} priority />
    {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
  </figure>
)

/** First screen: the logo's blue as a flat area. The photo hangs over its lower edge; on the front page
 *  the address, phone and e-mail stand beside it, on white. */
export async function Hero({ hero, home }: { hero: HeroData; home?: boolean }) {
  const c = home ? await getGlobal<Contact>('contact') : null
  return (
    <section className={`hero ${home ? 'hero-home' : ''} ${hero.image ? 'hero-photo' : ''}`}>
      <div className="wrap hero-grid">
        <Text hero={hero} />
        {hero.image && <Photo hero={hero} />}
        {c && (
          <address className="hero-contact">
            <p>
              <a href={c.phone.href}>{c.phone.label}</a>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>{c.address.map((l) => <span key={l}>{joined(l)}</span>)}</p>
          </address>
        )}
      </div>
    </section>
  )
}
