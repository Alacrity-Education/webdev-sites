import React from 'react'
import { Buttons, Picture } from '@/components/ui'
import type { Action, Media } from '@/types'

/** First screen of the home page. The photo has a white sky, so on wide screens it stands directly on the page. */
export const Hero: React.FC<{ title: string; lead: string; image: Media; actions: Action[] }> = ({ title, lead, image, actions }) => (
  <section className="hero">
    <Picture className="hero-photo" eager media={image} />
    <div className="wrap">
      <div className="hero-text">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
