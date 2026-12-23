import React from 'react'
import { A, Buttons, Md } from '@/components/Md'
import type { Action, Media } from '@/types'

/**
 * First screen of the home page: the stadium over the full width. The white panel with the title
 * goes down in steps, like the raker beams that carry the stands in the same photograph.
 */
export const Opening: React.FC<{
  title: string
  lead: string
  actions: Action[]
  image: Media
  caption: Action
}> = ({ title, lead, actions, image, caption }) => (
  <section className="opening">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={image.alt}
      fetchPriority="high"
      height={image.height}
      sizes="(max-width: 60rem) 130vw, 100vw"
      src={image.url}
      srcSet={image.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
      width={image.width}
    />
    <div className="opening-panel">
      <h1>{title}</h1>
      <p className="lead">
        <Md>{lead}</Md>
      </p>
      <Buttons actions={actions} />
    </div>
    <p className="opening-caption">
      <A href={caption.href}>{caption.label}</A>
    </p>
  </section>
)
