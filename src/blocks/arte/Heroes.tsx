import React from 'react'

import type { Img, LinkItem } from '@/components/arte/content'
import { Sign, type IconName } from '@/components/arte/icons'
import { A, Button, nb, Photo } from '@/components/arte/ui'

/** Home page opening: the photo, and the school's name beside it. */
export const HomeHero: React.FC<{
  title: string
  lead: string
  image: Img
  links: LinkItem[]
}> = ({ title, lead, image, links }) => (
  <section className="home-hero">
    <div className="home-hero__text">
      <h1>{title}</h1>
      <p className="lead">{nb(lead)}</p>
      <p className="buttons">
        {links.map((l, i) => (
          <Button key={l.href} link={l} line={i > 0} />
        ))}
      </p>
    </div>
    <Photo image={image} eager />
  </section>
)

/** The four quarters of the crest, each leading to one profile. */
export const Profiles: React.FC<{
  heading: string
  items: { icon: IconName; title: string; text: string; href: string }[]
}> = ({ heading, items }) => (
  <section aria-label={heading}>
    <ul className="quarters">
      {items.map((p) => (
        <li key={p.title}>
          <Sign name={p.icon} />
          <h2>
            <A href={p.href}>{p.title}</A>
          </h2>
          <p>{nb(p.text)}</p>
        </li>
      ))}
    </ul>
  </section>
)

/** Inner page opening: title, one or two sentences and, if there is one, a photo. */
export const PageHero: React.FC<{
  title: string
  lead?: string
  image?: Img | null
  links?: LinkItem[]
}> = ({ title, lead, image, links }) => (
  <section className={image ? 'page-hero page-hero--photo' : 'page-hero'}>
    <div className="wrap">
      <div>
        <h1>{nb(title)}</h1>
        {lead && <p className="lead">{nb(lead)}</p>}
        {links && (
          <ul className="page-hero__links">
            {links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{nb(l.label)}</A>
              </li>
            ))}
          </ul>
        )}
      </div>
      {image && <Photo image={image} eager sizes="(max-width: 900px) 100vw, 620px" />}
    </div>
  </section>
)
