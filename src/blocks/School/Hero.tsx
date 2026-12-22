import React from 'react'

import { Photo, type PhotoDoc } from '@/components/Photo'
import { Actions, type Action } from './shared'

/** The home page opening: title, a sentence and two buttons beside one large photograph. */
export const Hero: React.FC<{ title: string; lead: string; image: PhotoDoc; links?: Action[] }> = ({
  title,
  lead,
  image,
  links,
}) => (
  <section className="hero">
    <div className="hero-text">
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      <Actions links={links} />
    </div>
    <Photo media={image} sizes="(min-width: 64rem) 50vw, 100vw" eager />
  </section>
)
