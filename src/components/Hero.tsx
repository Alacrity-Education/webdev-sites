import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Lead: React.FC<{ hero: HeroData }> = ({ hero }) =>
  hero.lead ? (
    <p className="lead">
      <Md>{hero.lead}</Md>
    </p>
  ) : null

/** Front page: one wide photo with the gold plate of the logo set on its lower edge. Other pages: title, text and a photo beside them. */
export async function Hero({ hero, home }: { hero: HeroData; home?: boolean }) {
  if (home) {
    const c = await getGlobal<Contact>('contact')
    return (
      <section className="front">
        <Picture focus={hero.focus} media={hero.image!} priority />
        <div className="wrap front-row">
          <div className="plate">
            <h1>{joined(hero.title)}</h1>
            <Lead hero={hero} />
          </div>
          <address>
            <p>
              {c.phones.map((p) => (
                <a href={p.href} key={p.href}>
                  {p.label}
                </a>
              ))}
            </p>
            <p>{joined(c.address.join(', '))}</p>
          </address>
        </div>
      </section>
    )
  }
  return (
    <section className={`wrap top${hero.image ? ' top-photo' : ''}`}>
      <div>
        {hero.back && (
          <p className="back">
            <A href={hero.back.href}>{hero.back.label}</A>
          </p>
        )}
        <h1>{joined(hero.title)}</h1>
        <Lead hero={hero} />
        <Buttons actions={hero.actions} />
      </div>
      {hero.image && (
        <figure>
          <Picture focus={hero.focus} media={hero.image} priority />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  )
}
