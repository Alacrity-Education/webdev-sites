import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { A, Buttons, nb, Photo } from '@/components/site/ui'

export const HomeHero: React.FC<{ title: string; lead: string; links: LinkItem[]; image: Img }> = ({
  title,
  lead,
  links,
  image,
}) => (
  <section className="home-hero">
    <div className="home-hero__text">
      <h1>{nb(title)}</h1>
      <p className="lead">{nb(lead)}</p>
      <Buttons links={links} />
    </div>
    <div className="home-hero__photo">
      <Photo image={image} eager />
    </div>
  </section>
)

export const PageHero: React.FC<{ title: string; lead?: string; parent?: LinkItem }> = ({
  title,
  lead,
  parent,
}) => (
  <section className="page-hero">
    <div className="wrap">
      {parent && (
        <p className="page-hero__parent">
          <A href={parent.href}>{parent.label}</A>
        </p>
      )}
      <h1 className={title.length > 60 ? 'h1--long' : undefined}>{nb(title)}</h1>
      {lead && <p className="lead">{nb(lead)}</p>}
    </div>
  </section>
)
