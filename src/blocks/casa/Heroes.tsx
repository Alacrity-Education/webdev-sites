import React from 'react'

import type { Img, LinkItem } from '@/components/casa/content'
import { Button, nb, Photo } from '@/components/casa/ui'

const Buttons: React.FC<{ links?: LinkItem[] }> = ({ links }) =>
  links ? (
    <p className="buttons">
      {links.map((l, i) => (
        <Button key={l.href} link={l} line={i > 0} />
      ))}
    </p>
  ) : null

/** Home page opening: Giugaru's portrait, whose dark background runs on under the title. */
export const HomeHero: React.FC<{
  title: string
  lead: string
  image: Img
  caption: string
  links: LinkItem[]
}> = ({ title, lead, image, caption, links }) => (
  <section className="home-hero">
    <figure>
      <Photo image={image} eager crop={1.5} sizes="(max-width: 900px) 100vw, 70vw" />
      <figcaption>{caption}</figcaption>
    </figure>
    <div className="wrap">
      <div className="home-hero__text">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <Buttons links={links} />
      </div>
    </div>
  </section>
)

/** Inner page opening: title, one sentence and, if there is one, a photo. */
export const PageHero: React.FC<{
  title: string
  lead?: string
  image?: Img | null
  /** The facade's brick panel, for a page without a usable photo. */
  brick?: boolean
  links?: LinkItem[]
}> = ({ title, lead, image, brick, links }) => (
  <section className="page-hero">
    <div className="wrap">
      <div>
        <h1>{nb(title)}</h1>
        {lead && <p className="lead">{nb(lead)}</p>}
        <Buttons links={links} />
      </div>
      {image && <Photo image={image} eager crop={1.6} sizes="(max-width: 900px) 100vw, 640px" />}
      {brick && <div className="brick" />}
    </div>
  </section>
)
