import React from 'react'
import { Buttons, Picture } from '@/components/ui'
import type { Action, Media } from '@/types'

/** First screen of the home page. The photo ends in the same brown as the panel, so it needs no edge below. */
export const Hero: React.FC<{ title: string; lead: string; image: Media; actions: Action[] }> = ({ title, lead, image, actions }) => (
  <section className="hero">
    <Picture className="hero-photo" eager media={image} sizes="(min-width: 1100px) 56vw, 100vw" />
    <div className="hero-text">
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      <Buttons actions={actions} />
    </div>
  </section>
)
