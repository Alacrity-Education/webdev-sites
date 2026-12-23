import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Lead: React.FC<{ hero: HeroData }> = ({ hero }) =>
  hero.lead ? (
    <p className="lead">
      <Md>{hero.lead}</Md>
    </p>
  ) : null

/** First screen, painted like a hull: blue above the waterline, red below it.
 *  Front page: the red part starts where the red of the ship in the photo starts. */
export async function Hero({ hero, home }: { hero: HeroData; home?: boolean }) {
  if (home) {
    const c = await getGlobal<Contact>('contact')
    return (
      <section className="hull">
        <div className="hull-top">
          <h1>{joined(hero.title)}</h1>
          <Lead hero={hero} />
        </div>
        <Picture className="hull-photo" focus={hero.focus} media={hero.image!} priority />
        <div className="hull-keel">
          <p>
            <span>Telefon</span>
            <a href={c.phone.href}>{c.phone.label}</a>
          </p>
          <Buttons actions={hero.actions} />
        </div>
      </section>
    )
  }
  return (
    <section className={`page-hero${hero.image ? ' has-photo' : ''}`}>
      <div className="wrap">
        <div className="page-hero-text">
          <h1>{joined(hero.title)}</h1>
          <Lead hero={hero} />
          <Buttons actions={hero.actions} />
        </div>
        {hero.image && <Picture focus={hero.focus} media={hero.image} priority />}
      </div>
    </section>
  )
}
