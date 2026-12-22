import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { Button, nb, Photo } from '@/components/site/ui'

/** Home page opening: the title on white, the building beside it up to the screen's edge. */
export const HomeHero: React.FC<{ title: string; lead: string; image: Img; links: LinkItem[] }> = ({
  title,
  lead,
  image,
  links,
}) => (
  <section className="home-hero">
    <div className="home-hero__text">
      <h1>
        {title.split('\n').map((line) => (
          <span key={line}>{line} </span>
        ))}
      </h1>
      <p className="lead">{lead}</p>
      <p className="buttons">
        {links.map((l, i) => (
          <Button key={l.href} link={l} line={i > 0} />
        ))}
      </p>
    </div>
    <Photo image={image} eager crop={1.5} sizes="(max-width: 900px) 100vw, 62vw" />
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
