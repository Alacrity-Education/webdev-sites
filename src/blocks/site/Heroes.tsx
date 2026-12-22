import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { A, nb, Photo, Rich } from '@/components/site/ui'

/** One wide photograph with the name on a flat panel in the logo's colour. */
export const HomeHero: React.FC<{ title: string; lead: string; links: LinkItem[]; image: Img }> = ({
  title,
  lead,
  links,
  image,
}) => (
  <section className="home-hero">
    <Photo image={image} eager sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" />
    <div className="wrap">
      <div className="home-hero__panel">
        <h1>{nb(title)}</h1>
        <p className="lead">{nb(lead)}</p>
        <p className="buttons">
          {links.map((l, i) => (
            <A key={l.href} className={i ? 'button button--ghost' : 'button button--light'} href={l.href}>
              {nb(l.label)}
            </A>
          ))}
        </p>
      </div>
    </div>
  </section>
)

export const PageHero: React.FC<{ title: string; lead?: string }> = ({ title, lead }) => (
  <section className="page-hero">
    <div className="wrap">
      <h1>{nb(title)}</h1>
      {lead && <p className="lead"><Rich text={lead} /></p>}
    </div>
    <div className="stitch" />
  </section>
)
