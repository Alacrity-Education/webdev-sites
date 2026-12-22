import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { Button, nb, Photo } from '@/components/site/ui'

/** Home page opening: the name on red, a photo cut along the slant of the logo's petals. */
export const HomeHero: React.FC<{
  title: string
  lead: string
  image: Img
  caption: string
  links: LinkItem[]
}> = ({ title, lead, image, caption, links }) => (
  <section className="home-hero">
    <div className="home-hero__text">
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      <p className="buttons">
        {links.map((l, i) => (
          <Button key={l.href} link={l} line={i > 0} />
        ))}
      </p>
    </div>
    <figure>
      <div className="home-hero__photo">
        <Photo image={image} eager sizes="(max-width: 900px) 110vw, 75vw" />
      </div>
      <figcaption>{nb(caption)}</figcaption>
    </figure>
  </section>
)

/** Inner page opening: the title and one or two sentences. */
export const PageHero: React.FC<{ title: string; lead?: string; meta?: string }> = ({
  title,
  lead,
  meta,
}) => (
  <section className="page-hero">
    <div className="wrap">
      {meta && <p className="meta">{meta}</p>}
      <h1>{nb(title)}</h1>
      {lead && <p className="lead">{nb(lead)}</p>}
    </div>
  </section>
)
