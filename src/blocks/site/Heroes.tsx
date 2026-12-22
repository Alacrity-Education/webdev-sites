import React from 'react'

import { getFooter, type Img, type LinkItem } from '@/components/site/content'
import { A, nb, Photo } from '@/components/site/ui'

/** Title and phone on white, then one wide photograph of the lodge. */
export const HomeHero: React.FC<{ title: string; lead: string; link: LinkItem; image: Img }> = async ({
  title,
  lead,
  link,
  image,
}) => {
  const { mobile } = (await getFooter()).contact
  return (
    <section className="home-hero">
      <div className="wrap">
        <div className="home-hero__text">
          <h1>{nb(title)}</h1>
          <div>
            <p className="lead">{nb(lead)}</p>
            <p className="buttons">
              <a className="button" href={mobile.href}>
                {nb(`Sunați: ${mobile.number}`)}
              </a>
              <A className="button button--line" href={link.href}>
                {link.label}
              </A>
            </p>
          </div>
        </div>
        <Photo image={image} eager sizes="(min-width: 1280px) 1200px, 100vw" />
      </div>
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
