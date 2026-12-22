import Link from 'next/link'
import React from 'react'

import { Photo } from './Photo'
import type { Img } from './types'

/** Cardul site-ului: fotografie, titlu, loc, text scurt. Tot cardul este link. */
export const Card: React.FC<{
  href: string
  title: string
  image?: Img
  place?: string
  text?: string
  /** Pe ce nivel stă titlul în pagină. */
  as?: 'h2' | 'h3'
}> = ({ href, title, image, place, text, as: Title = 'h3' }) => (
  <li className="card">
    {image ? <Photo media={image} /> : <p className="card-empty">Fotografie de completat</p>}
    <div className="card-text">
      <Title>
        <Link href={href}>{title}</Link>
      </Title>
      {place && <p className="place">{place}</p>}
      {text && <p>{text}</p>}
    </div>
  </li>
)

export const placeCard = (l: { slug: string; name: string; place: string; image?: Img }) => ({
  href: `/muzee/${l.slug}`,
  title: l.name,
  place: l.place,
  image: l.image,
})
