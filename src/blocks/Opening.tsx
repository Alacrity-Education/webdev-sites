import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action, Media } from '@/types'

/** First screen: the office's line, then its photograph cut like the letter A of the logo, with the
 * logo's red triangle before it. */
export const Opening: React.FC<{
  title: string
  lead: string
  image: Media
  caption: string
  actions: Action[]
}> = ({ title, lead, image, caption, actions }) => (
  <section className="opening">
    <div className="wrap opening-text">
      <h1>{title}</h1>
      <div>
        <p className="lead">
          <Md>{lead}</Md>
        </p>
        <Buttons actions={actions} />
      </div>
    </div>
    <div className="opening-picture">
      <span aria-hidden="true" className="opening-triangle" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={image.alt}
        fetchPriority="high"
        height={image.height}
        src={image.url}
        width={image.width}
      />
    </div>
    <p className="wrap opening-caption">
      <Md>{caption}</Md>
    </p>
  </section>
)
