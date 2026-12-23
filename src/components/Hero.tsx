import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Hero as HeroData, Lang } from '@/types'
import { Buttons, joined, Md } from './Md'

/** Front page: a white tiled floor with a red inlay, as the company laid at Liberty Center.
 *  The inlay leaves the drawing and becomes the strip with phone, e-mail and address. */
const Floor: React.FC<{ lang: Lang }> = async ({ lang }) => {
  const c = await getGlobal<Contact>('contact')
  return (
    <>
      <picture className="floor">
        <source media="(max-width: 43.99rem)" srcSet="/pardoseala-mobil.svg" />
        <img alt="" height="420" src="/pardoseala.svg" width="2000" />
      </picture>
      <div className="strip">
        <address className="wrap">
          <a href={c.phone[lang].href}>{c.phone[lang].label}</a>
          <a href={`mailto:${c.email}`}>{c.email}</a>
          <span>{joined(c.address[lang].join(', '))}</span>
        </address>
      </div>
    </>
  )
}

export const Hero: React.FC<{ hero: HeroData; home?: boolean; lang: Lang; children?: React.ReactNode }> = ({ hero, home, lang, children }) => (
  <section className={`hero ${home ? 'hero-home' : 'hero-page'}`}>
    <div className="wrap">
      {children}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {home && <Floor lang={lang} />}
  </section>
)
