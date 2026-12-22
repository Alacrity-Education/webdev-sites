import React from 'react'

import type { Img, LinkItem } from '@/components/serafim/content'
import { Curve } from '@/components/serafim/Curve'
import { A, Buttons, nb, Photo } from '@/components/serafim/ui'

/** Home page opening: the banner's wave between the text and the photo. */
export const HomeHero: React.FC<{
  title: string
  lead: string
  image: Img
  links: LinkItem[]
}> = ({ title, lead, image, links }) => (
  <section className="home-hero">
    <Photo image={image} eager />
    <div className="home-hero__text">
      <Curve kind="side" />
      <Curve kind="top" />
      <h1>{nb(title)}</h1>
      <p className="lead">{nb(lead)}</p>
      <Buttons links={links} />
    </div>
  </section>
)

/** Inner page opening: title, one or two sentences and, if there is one, a photo. */
export const PageHero: React.FC<{
  title: string
  lead?: string
  image?: Img | null
  back?: LinkItem
}> = ({ title, lead, image, back }) => (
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
        <h1>{nb(title)}</h1>
        {lead && <p className="lead">{nb(lead)}</p>}
      </div>
      {image && <Photo image={image} eager />}
    </div>
  </section>
)
