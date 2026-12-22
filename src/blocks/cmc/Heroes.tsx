import React from 'react'

import type { Img, LinkItem } from '@/components/cmc/content'
import { Button, nb, Photo } from '@/components/cmc/ui'

/** Home page opening: one photo with a red panel set into its corner. */
export const HomeHero: React.FC<{
  title: string
  lead: string
  image: Img
  caption: string
  links: LinkItem[]
}> = ({ title, lead, image, caption, links }) => (
  <section className="home-hero">
    <figure>
      <Photo image={image} eager crop={1.9} sizes="100vw" />
      <figcaption>{caption}</figcaption>
    </figure>
    <div className="wrap">
      <div className="home-hero__panel">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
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
export const PageHero: React.FC<{
  title: string
  lead?: string
  image?: Img | null
  poster?: boolean
}> = ({ title, lead, image, poster }) => (
  <section className={image ? 'page-hero page-hero--photo' : 'page-hero'}>
    <div className="wrap">
      <div className="page-hero__text">
        <h1>{nb(title)}</h1>
        {lead && <p className="lead">{nb(lead)}</p>}
      </div>
      {image && (
        <Photo
          image={image}
          eager
          crop={poster ? undefined : 1.7}
          sizes="(max-width: 900px) 100vw, 640px"
          className={poster ? 'poster' : undefined}
        />
      )}
    </div>
  </section>
)
