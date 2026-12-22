import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { A, nb, Photo } from '@/components/site/ui'

/** One wide photo; the title sits on a flat blue panel over its lower edge. */
export const HomeHero: React.FC<{ title: string; lead: string; links: LinkItem[]; image: Img; caption: string }> = ({
  title,
  lead,
  links,
  image,
  caption,
}) => (
  <section className="home-hero wrap">
    <figure>
      <Photo image={image} eager />
      <figcaption>{nb(caption)}</figcaption>
    </figure>
    <div className="home-hero__panel">
      <h1>{nb(title)}</h1>
      <p className="lead">{nb(lead)}</p>
      <p className="buttons">
        {links.map((l, i) => (
          <A key={l.href} href={l.href} className={i ? 'button button--ghost' : 'button button--white'}>
            {l.label}
          </A>
        ))}
      </p>
    </div>
  </section>
)

export const PageHero: React.FC<{ title: string; lead?: string; parent?: LinkItem }> = ({ title, lead, parent }) => (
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
