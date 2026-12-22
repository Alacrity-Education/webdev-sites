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

/** First screen, built like the window of the logo: white bars, one pane in the brand's navy.
 *  Front page: four panes over one photo. Other pages: the title pane, then the photo. */
export async function Hero({ hero, home }: { hero: HeroData; home?: boolean }) {
  if (home) {
    const c = await getGlobal<Contact>('contact')
    return (
      <section className="hero wrap">
        <div className="window">
          <h1 className="pane">{joined(hero.title)}</h1>
          <div className="window-photo">
            <Picture focus={hero.focus} media={hero.image!} priority sizes="(min-width: 80rem) 76rem, 100vw" />
          </div>
        </div>
        {hero.caption && <p className="window-caption">{joined(hero.caption)}</p>}
        <div className="hero-foot">
          <Lead hero={hero} />
          <address>
            <a href={c.phone.href}>{c.phone.label}</a>
            <a href={`mailto:${c.email}`}>{c.email}</a>
            {c.address.map((l) => (
              <span key={l}>{joined(l)}</span>
            ))}
          </address>
          <Buttons actions={hero.actions} />
        </div>
      </section>
    )
  }
  return (
    <section className={`hero wrap panes${hero.image ? '' : ' panes-one'}`}>
      <div className="pane">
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
