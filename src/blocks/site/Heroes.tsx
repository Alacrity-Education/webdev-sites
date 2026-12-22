import React from 'react'

import { getFooter, type Img, type LinkItem, tel } from '@/components/site/content'
import { A, nb, Photo, Rich } from '@/components/site/ui'

/** Name of the place on a flat green field, one wide photograph, the pool mosaic under both. */
export const HomeHero: React.FC<{ title: string; lead: string; links: LinkItem[]; image: Img; caption: string }> = ({
  title,
  lead,
  links,
  image,
  caption,
}) => (
  <section className="home-hero mosaic">
    <div className="home-hero__text">
      <h1>{nb(title)}</h1>
      <p className="lead">{nb(lead)}</p>
      <p className="buttons">
        {links.map((l, i) => (
          <A key={l.href} href={l.href} className={i ? 'button button--ghost' : 'button button--light'}>
            {nb(l.label)}
          </A>
        ))}
      </p>
    </div>
    <figure>
      <Photo image={image} eager sizes="(min-width: 960px) 1250px, 170vw" />
      <figcaption>{nb(caption)}</figcaption>
    </figure>
  </section>
)

/** Page title. `unit` adds that unit's phone and e-mail, `jump` links to the sections of a long page. */
export const PageHero: React.FC<{ title: string; lead?: string; image?: Img; unit?: string; jump?: LinkItem[] }> = async ({
  title,
  lead,
  image,
  unit,
  jump,
}) => {
  const u = unit ? (await getFooter()).units.find((x) => x.key === unit) : undefined
  return (
    <section className="page-hero mosaic">
      <div className={image ? 'wrap page-hero__grid' : 'wrap'}>
        <div className="page-hero__text">
          <h1>{nb(title)}</h1>
          {lead && (
            <p className="lead">
              <Rich text={lead} />
            </p>
          )}
          {u && (
            <p className="page-hero__contact">
              {u.phones.map((p) => (
                <a key={p} className="tel" href={tel(p)}>
                  {nb(p)}
                </a>
              ))}
              <a href={`mailto:${u.email}`}>{u.email}</a>
            </p>
          )}
          {jump && (
            <nav aria-label="Pe această pagină">
              <ul className="jump">
                {jump.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
        {image && <Photo image={image} eager sizes="(min-width: 900px) 620px, 100vw" />}
      </div>
    </section>
  )
}
