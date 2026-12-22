import React from 'react'

import type { Img, LinkItem } from '@/components/ccs/content'
import { A, Photo } from '@/components/ccs/ui'

/** Home page opening: one photo, a short title, at most two buttons. */
export const HomeHero: React.FC<{
  title: string
  image: Img
  focus?: string
  links: LinkItem[]
}> = ({ title, image, focus, links }) => (
  <section className="home-hero">
    {/* On a phone the height sets the size: the wide photo is drawn about 1500 px across. */}
    <Photo image={image} focus={focus} eager sizes="(max-width: 900px) 1500px, 122vw" />
    <div className="wrap">
      <h1>{title}</h1>
      <p className="buttons">
        {links.map((l, i) => (
          <A key={l.href} href={l.href} className={i ? 'button button--line' : 'button'}>
            {l.label}
          </A>
        ))}
      </p>
    </div>
  </section>
)

/** Inner page opening: title on the logo's blue, with one photo beside it. */
export const PageHero: React.FC<{
  title: string
  kicker?: React.ReactNode
  lead?: string
  image?: Img | null
  focus?: string
}> = ({ title, kicker, lead, image, focus }) => (
  <section className="page-hero">
    <div className="wrap">
      <div className="page-hero__text">
        {kicker && <p>{kicker}</p>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {image && (
        <Photo
          image={image}
          focus={focus}
          eager
          crop={1.55}
          sizes="(max-width: 900px) 100vw, 640px"
        />
      )}
    </div>
  </section>
)
