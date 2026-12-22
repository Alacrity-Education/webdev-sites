import React from 'react'

import { getFooter, type Img, type LinkItem } from '@/components/site/content'
import { A, nb, Photo } from '@/components/site/ui'

/** A flat red panel with the name and the phone, beside one large photograph. */
export const HomeHero: React.FC<{ title: string; lead: string; link: LinkItem; image: Img }> = async ({
  title,
  lead,
  link,
  image,
}) => {
  const { riding, stay } = (await getFooter()).contact
  return (
    <section className="home-hero">
      <div className="home-hero__panel">
        <h1>{nb(title)}</h1>
        <p className="lead">{nb(lead)}</p>
        <p className="buttons">
          <a className="button button--white" href={riding.href}>
            {nb(`Sunați: ${riding.number}`)}
          </a>
          <A className="button button--ghost" href={link.href}>
            {link.label}
          </A>
        </p>
        <p className="home-hero__stay">
          Pentru cazare: <a href={stay.href}>{nb(stay.number)}</a>
        </p>
      </div>
      <Photo image={image} eager />
    </section>
  )
}

export const PageHero: React.FC<{ title: string; lead?: string }> = ({ title, lead }) => (
  <section className="page-hero">
    <div className="wrap">
      <h1>{nb(title)}</h1>
      {lead && <p className="lead">{nb(lead)}</p>}
    </div>
  </section>
)
