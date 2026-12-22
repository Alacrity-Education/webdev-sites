import React from 'react'

import { Lattice, nb, Photo } from '@/components/ui'
import { getHotel, type Img, type Lang, type LinkItem } from '@/site/content'
import { strings } from '@/site/strings'

/** Flat burgundy with the title and the phone, beside one large photograph. */
export const HomeHero: React.FC<{ lang: Lang; title: string; lead: string; link: LinkItem; image: Img }> = async ({
  lang,
  title,
  lead,
  link,
  image,
}) => {
  const { phone } = await getHotel()
  return (
    <section className="home-hero">
      <div className="home-hero__text">
        <Lattice className="home-hero__lattice" />
        <h1>{nb(title)}</h1>
        <p className="lead">{nb(lead)}</p>
        <p className="buttons">
          <a className="button button--white" href={phone.href}>
            {nb(`${strings[lang].book}: ${phone.number}`)}
          </a>
          <a className="button button--ghost" href={link.href}>
            {link.label}
          </a>
        </p>
      </div>
      <Photo image={image} lang={lang} eager sizes="(min-width: 1000px) 62vw, 100vw" />
    </section>
  )
}

export const PageHero: React.FC<{ lang: Lang; title: string; lead?: string; image?: Img }> = ({
  lang,
  title,
  lead,
  image,
}) => (
  <section className={image ? 'page-hero page-hero--photo' : 'page-hero'}>
    <div className="wrap">
      <div>
        <h1>{nb(title)}</h1>
        {lead && <p className="lead">{nb(lead)}</p>}
      </div>
      {image && <Photo image={image} lang={lang} eager sizes="(min-width: 900px) 640px, 100vw" />}
    </div>
  </section>
)
