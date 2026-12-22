import React from 'react'

import { Photo, type PhotoDoc } from '@/components/Photo'
import { Actions, type Action } from './shared'

/** The home page opening: one large photograph, a short title, one button. */
export const Hero: React.FC<{ title: string; image: PhotoDoc; links?: Action[] }> = ({
  title,
  image,
  links,
}) => (
  <section className="hero">
    <Photo media={image} sizes="100vw" eager />
    <div className="wrap">
      <h1>{title}</h1>
      <Actions links={links} />
    </div>
  </section>
)
