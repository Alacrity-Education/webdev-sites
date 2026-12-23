import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'

/** First screen of the home page: a street plan of Tulcea with the head office marked. */
export const Opening: React.FC<{
  title: string
  lead: string
  actions: Action[]
  map: { src: string; alt: string; caption: string }
}> = ({ title, lead, actions, map }) => (
  <section className="opening">
    <div className="opening-text">
      <h1>{title}</h1>
      <p className="lead">
        <Md>{lead}</Md>
      </p>
      <Buttons actions={actions} />
    </div>
    <figure className="opening-map">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={map.alt} height={1700} src={map.src} width={2400} />
      <figcaption>
        <svg aria-hidden="true" height="16" viewBox="0 0 32 30" width="17">
          <path d="M16 3 29 26H3z" fill="#fff" stroke="#0068ae" strokeLinejoin="round" strokeWidth="4" />
          <circle cx="16" cy="18.5" fill="#0068ae" r="3" />
        </svg>
        <span>
          <Md>{map.caption}</Md>
        </span>
      </figcaption>
    </figure>
  </section>
)
