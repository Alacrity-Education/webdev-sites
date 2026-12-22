import React from 'react'

import { getFooter, type Img, type LinkItem } from '@/components/site/content'
import { A, nb, Photo } from '@/components/site/ui'

/** One wide photograph of the course; the title stands on a white panel cut into its lower edge. */
export const HomeHero: React.FC<{ title: string; lead: string; link: LinkItem; image: Img }> = async ({
  title,
  lead,
  link,
  image,
}) => {
  const phone = (await getFooter()).contact.phones[0]!
  return (
    <section className="home-hero">
      {/* The box is wider than tall on desktop, taller on phones: ask for enough pixels in both. */}
      <Photo image={image} eager sizes="(min-width: 700px) 100vw, 150vw" />
      <div className="wrap">
        <div className="home-hero__panel">
          <h1>{nb(title)}</h1>
          <p className="lead">{nb(lead)}</p>
          <p className="buttons">
            <A className="button" href={link.href}>
              {link.label}
            </A>
            <a className="button button--line" href={phone.href}>
              {nb(`Sunați: ${phone.number}`)}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

/** Green band with the drawing from the club's logo. */
export const PageHero: React.FC<{ title: string; lead?: string }> = ({ title, lead }) => (
  <section className="page-hero">
    <div className="wrap">
      <div>
        <h1>{nb(title)}</h1>
        {lead && <p className="lead">{nb(lead)}</p>}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/desen-alb.svg" alt="" width={3040} height={1760} />
    </div>
  </section>
)
