import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Hero as HeroData, Lang } from '@/types'
import { STRINGS } from '@/utilities/strings'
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

/** Front page: the photo from the left edge of the screen, the text beside it, then phone, e-mail and address
 *  on one blue bar. Other pages: the title on the pale tint, with a photo on the right where there is one. */
export async function Hero({ hero, lang, home }: { hero: HeroData; lang: Lang; home?: boolean }) {
  if (!home)
    return (
      <section className="title-band">
        <div className={`wrap${hero.image ? ' title-photo' : ''}`}>
          <Text hero={hero} />
          {hero.image && <Picture focus={hero.focus} lang={lang} media={hero.image} priority />}
        </div>
      </section>
    )
  const c = await getGlobal<Contact>('contact')
  const s = STRINGS[lang]
  return (
    <section>
      <div className="front">
        <Text hero={hero} />
        <Picture focus={hero.focus} lang={lang} media={hero.image!} priority />
      </div>
      <div className="contact-bar">
        <dl className="wrap">
          <div>
            <dt>{s.mobile}</dt>
            <dd>
              <a href={c.phone.href}>{c.phone[lang]}</a>
            </dd>
          </div>
          <div>
            <dt>{s.email}</dt>
            <dd>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </dd>
          </div>
          <div>
            <dt>{s.address}</dt>
            <dd>{joined(c.address[lang].slice(0, 2).join(', '))}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
