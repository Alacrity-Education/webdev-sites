import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { A, Buttons, nb, Photo } from '@/components/site/ui'

export type PhoneItem = { label: string; phone: string; href: string }

/** One large photo beside the title and, on the red band, the admission telephones. */
export const HomeHero: React.FC<{
  title: string
  lead: string
  links: LinkItem[]
  image: Img
  caption: string
  phones: { title: string; note: string; items: PhoneItem[] }
}> = ({ title, lead, links, image, caption, phones }) => (
  <section className="home-hero">
    <div className="home-hero__row">
      <Photo image={image} eager sizes="(min-width: 900px) 60vw, 110vw" />
      <div className="home-hero__text">
        <h1>{nb(title)}</h1>
        <p className="lead">{nb(lead)}</p>
        <Buttons links={links} />
        <p className="small home-hero__caption">{nb(caption)}</p>
      </div>
    </div>
    <aside className="band" aria-label={phones.title}>
      <div className="wrap">
        <div>
          <h2>{phones.title}</h2>
          <p>{nb(phones.note)}</p>
        </div>
        <PhoneList items={phones.items} />
      </div>
    </aside>
  </section>
)

export const PhoneList: React.FC<{ items: PhoneItem[] }> = ({ items }) => (
  <ul className="phones">
    {items.map((p) => (
      <li key={p.phone}>
        <span>{p.label}</span>
        <a href={p.href}>{p.phone}</a>
      </li>
    ))}
  </ul>
)

export const PageHero: React.FC<{ title: string; lead?: string; parent?: LinkItem }> = ({ title, lead, parent }) => (
  <section className="page-hero">
    <div className="wrap">
      {parent && (
        <p className="page-hero__parent">
          <A href={parent.href}>{parent.label}</A>
        </p>
      )}
      <h1>{nb(title)}</h1>
      {lead && <p className="lead">{nb(lead)}</p>}
    </div>
  </section>
)
