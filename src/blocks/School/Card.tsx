import Link from 'next/link'
import React from 'react'

import { Photo, type PhotoDoc } from '@/components/Photo'

/** The site's one card: picture, title, short text. With `href` all of it is the link. */
export const Card: React.FC<{
  title: string
  href?: string
  image?: PhotoDoc
  sizes?: string
  /** Posters are shown whole, photographs are cropped to one shape. */
  poster?: boolean
  /** The title already says what the picture shows. */
  decorative?: boolean
  as?: 'h2' | 'h3' | 'p'
  children?: React.ReactNode
}> = ({ title, href, image, sizes = '100vw', poster, decorative, as: Title = 'h3', children }) => (
  <li className={href ? 'card is-link' : 'card'}>
    {image && (
      <Photo
        media={image}
        sizes={sizes}
        decorative={decorative}
        className={poster ? 'card-image is-poster' : 'card-image'}
      />
    )}
    <div className="card-text">
      <Title className="card-title">{href ? <Link href={href}>{title}</Link> : title}</Title>
      {children}
    </div>
  </li>
)
