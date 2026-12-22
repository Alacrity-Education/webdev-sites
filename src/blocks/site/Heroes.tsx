import React from 'react'

import { getFooter, type Img, type LinkItem } from '@/components/site/content'
import { A, nb, Photo } from '@/components/site/ui'

/** One wide photograph across the screen, then title, summary and phone on white. */
export const HomeHero: React.FC<{ title: string; lead: string; link: LinkItem; image: Img }> = async ({
  title,
  lead,
  link,
  image,
}) => {
  const { mobile } = (await getFooter()).contact
  return (
    <section className="home-hero">
      <Photo image={image} eager sizes="(max-width: 800px) 800px, 100vw" />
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
      </div>
    </section>
  )
}

export const PageHero: React.FC<{ title: string; lead?: string }> = ({ title, lead }) => (
  <section className="page-hero">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="page-hero__sun" src="/soare.svg" alt="" width={572} height={533} />
    <div className="wrap">
      <h1>{nb(title)}</h1>
      {lead && <p className="lead">{nb(lead)}</p>}
    </div>
  </section>
)
