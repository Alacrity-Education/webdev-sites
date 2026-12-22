import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { Buttons, nb, Photo } from '@/components/site/ui'

/** The line and hook from the emblem. The site's one motif, used only in these two blocks. */
const Hook: React.FC = () => (
  <span className="hook" aria-hidden="true">
    <svg width="28" height="44" viewBox="0 0 28 44" fill="none" stroke="currentColor" strokeWidth="3">
      <path d="M19.5 -2v30a8.5 8.5 0 0 1-17 0v-7l6 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
)

export const HomeHero: React.FC<{ title: string; lead: string; links: LinkItem[]; image: Img }> = ({
  title,
  lead,
  links,
  image,
}) => (
  <section className="home-hero">
    <div className="home-hero__text">
      <Hook />
      <h1>{nb(title)}</h1>
      <p className="lead">{nb(lead)}</p>
      <Buttons links={links} />
    </div>
    <div className="home-hero__photo">
      <Photo image={image} eager />
    </div>
  </section>
)

export const PageHero: React.FC<{ title: string; lead?: string; parent?: string }> = ({ title, lead, parent }) => (
  <section className="page-hero">
    <div className="wrap">
      <Hook />
      {parent && <p className="page-hero__parent">{nb(parent)}</p>}
      <h1>{nb(title)}</h1>
      {lead && <p className="lead">{nb(lead)}</p>}
    </div>
  </section>
)

/** A picture with its caption, across the text column. */
export const Picture: React.FC<{ image: Img; caption: string }> = ({ image, caption }) => (
  <section className="section">
    <figure className="wrap picture">
      <Photo image={image} />
      <figcaption>{nb(caption)}</figcaption>
    </figure>
  </section>
)
