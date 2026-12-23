import React from 'react'
import { getFirm } from '@/data/site'
import { type Lang, T } from '@/i18n'
import type { Hero as HeroData } from '@/types'
import { tel } from '@/utilities/phone'
import { Binders } from './Binders'
import { Buttons, joined } from './Md'

/** The front page has the drawing and the red strip; every other page a title, with the photo of its section. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => (
  <>
    <section className={hero.drawing ? 'hero' : 'page-head'}>
      <div className="wrap">
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={hero.actions} lang={lang} />
        </div>
        {hero.drawing && <Binders />}
        {hero.photo && <img alt={hero.photoAlt ?? hero.photo.alt} height={hero.photo.height} src={hero.photo.url} width={hero.photo.width} />}
      </div>
    </section>
    {hero.drawing && <Strip lang={lang} />}
  </>
)

const Strip: React.FC<{ lang: Lang }> = async ({ lang }) => {
  const { phone, email, address } = await getFirm()
  const t = T[lang]
  return (
    <section aria-label={t.contact} className="strip">
      <dl className="wrap">
        <div>
          <dt>{t.phone}</dt>
          <dd>
            <a className="nowrap" href={tel(phone)}>
              {phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>{t.email}</dt>
          <dd>
            <a href={`mailto:${email}`}>{email}</a>
          </dd>
        </div>
        <div>
          <dt>{t.address}</dt>
          <dd>{joined(address[lang])}</dd>
        </div>
      </dl>
    </section>
  )
}
