import React from 'react'

import type { Img, LinkItem } from '@/components/casa/content'
import { Button, nb, Photo } from '@/components/casa/ui'

/** Home page opening: the wide photo of the façade, with the title on white below it. */
export const HomeHero: React.FC<{
  title: string
  lead: string
  image: Img
  links: LinkItem[]
}> = ({ title, lead, image, links }) => (
  <section className="home-hero">
    <Photo image={image} eager />
    <div className="wrap">
      <div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
      <p className="buttons">
        {links.map((l, i) => (
          <Button key={l.href} link={l} line={i > 0} />
        ))}
      </p>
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
      <div className="page-hero__text">
        <h1>{nb(title)}</h1>
        {lead && <p className="lead">{nb(lead)}</p>}
      </div>
      {image && <Photo image={image} eager />}
    </div>
  </section>
)
