import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen, built like the logo: a course between two navy flanges, title and photo.
 *  The front page has a second course: a light blue block, set off to the side, with the contact details. */
export async function Hero({ hero, home }: { hero: HeroData; home?: boolean }) {
  const c = home ? await getGlobal<Contact>('contact') : null
  return (
    <section className={`hero${home ? ' hero-home' : ''}${hero.image ? '' : ' hero-text'}`}>
      <div className="flange">
        <div className="wrap course">
          <div className="course-text">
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
          {hero.image && <Picture focus={hero.focus} media={hero.image} priority />}
        </div>
      </div>
      {c && (
        <div className="flange">
          <div className="wrap">
            <address className="block">
              <p>
                <a href={c.phone.href}>{c.phone.label}</a>
                <span>telefon/fax</span>
              </p>
              <p>
                <a href={`mailto:${c.email}`}>{c.email}</a>
                <span>e-mail</span>
              </p>
              <p>
                {c.address.map((l) => (
                  <span key={l}>{joined(l)}</span>
                ))}
              </p>
            </address>
          </div>
        </div>
      )}
    </section>
  )
}
