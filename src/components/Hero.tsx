import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Text: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <div className="hero-text">
    {hero.up && (
      <p className="up">
        <A href={hero.up.href}>{hero.up.label}</A>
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

/** Home page: three panes with white bars between them, like the window in the logo. One holds the photo, one the
 *  title, and the red one the phone number. Inner pages: the title, with a photo beside it where there is one. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home ? (
    <section className="hero-home">
      <Text hero={hero} />
      <figure className="hero-image">
        <Picture focus={hero.focus} media={hero.image!} priority sizes="(min-width: 60rem) 58vw, 100vw" />
      </figure>
      <div className="hero-call">
        <h2>{joined(hero.call!.title)}</h2>
        <a className="hero-phone" href={hero.call!.phone.href}>
          {hero.call!.phone.label}
        </a>
        <a href={hero.call!.mail.href}>{hero.call!.mail.label}</a>
      </div>
    </section>
  ) : (
    <section className={hero.image ? 'hero-photo' : 'hero-plain'}>
      <div className="wrap hero-row">
        <Text hero={hero} />
        {hero.image && (
          <figure className="hero-image">
            <Picture focus={hero.focus} media={hero.image} priority sizes="(min-width: 56rem) 38rem, 92vw" />
            {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
