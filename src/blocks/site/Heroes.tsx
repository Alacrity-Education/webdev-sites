import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { A, Buttons, nb, Photo } from '@/components/site/ui'

/** Home page opening: a wide photo with the title in a blue panel over its lower edge. */
export const HomeHero: React.FC<{
  title: string
  lead: string
  image: Img
  links: LinkItem[]
}> = ({ title, lead, image, links }) => (
  <section className="home-hero">
    <Photo image={image} eager />
    <div className="wrap">
      <div className="home-hero__panel">
        <h1>{nb(title)}</h1>
        <p className="lead">{nb(lead)}</p>
        <Buttons links={links} />
      </div>
    </div>
  </section>
)

/** Inner page opening: title, one or two sentences and, if there is one, a photo. */
export const PageHero: React.FC<{
  title: string
  lead?: string
  image?: Img | null
  /** For logos: shown whole, on white. */
  contain?: boolean
  back?: LinkItem
  meta?: string
}> = ({ title, lead, image, contain, back, meta }) => (
  <section className={image ? 'page-hero page-hero--photo' : 'page-hero'}>
    <div className="wrap">
      <div>
        {back && (
          <p className="page-hero__back">
            <A href={back.href}>
              <span aria-hidden="true">← </span>
              {back.label}
            </A>
          </p>
        )}
        <h1 className={title.length > 60 ? 'long' : undefined}>{nb(title)}</h1>
        {meta && <p className="page-hero__meta">{nb(meta)}</p>}
        {lead && <p className="lead">{nb(lead)}</p>}
      </div>
      {image && <Photo image={image} eager className={contain ? 'contain' : undefined} />}
    </div>
  </section>
)
