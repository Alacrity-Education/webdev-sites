import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { Button, nb, Photo } from '@/components/site/ui'

/** Home page opening: the hall across the whole screen, the name on a red band under it. */
export const HomeHero: React.FC<{ title: string; lead: string; image: Img; links: LinkItem[] }> = ({
  title,
  lead,
  image,
  links,
}) => (
  <section className="home-hero">
    <Photo image={image} eager sizes="(max-width: 700px) 150vw, 100vw" />
    <div className="home-hero__band">
      <div className="wrap">
        <div>
          <h1>{title}</h1>
          <p className="lead">{nb(lead)}</p>
        </div>
        <p className="buttons">
          {links.map((l, i) => (
            <Button key={l.href} link={l} line={i > 0} />
          ))}
        </p>
      </div>
    </div>
  </section>
)

/** Inner page opening: title, one sentence and, if there is one, a photo. */
export const PageHero: React.FC<{ title: string; lead?: string; image?: Img | null }> = ({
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
      {image && <Photo image={image} eager crop={1.6} sizes="(max-width: 900px) 100vw, 620px" />}
    </div>
  </section>
)
