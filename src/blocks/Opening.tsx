import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action, Media } from '@/types'

/** First screen of the home page. The photograph fades to white, so it needs no frame. */
export const Opening: React.FC<{
  title: string
  lead: string
  actions: Action[]
  image: Media
}> = ({ title, lead, actions, image }) => (
  <section className="opening">
    <div className="wrap">
      <div className="opening-text">
        <h1>{title}</h1>
        <p className="lead">
          <Md>{lead}</Md>
        </p>
        <Buttons actions={actions} />
      </div>
    </div>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt={image.alt} height={image.height} src={image.url} width={image.width} />
  </section>
)
