import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action, Media } from '@/types'

/** First screen of the home page: the staircase photograph, the text on its white wall. */
export const Cover: React.FC<{ title: string; lead: string; image: Media; caption: string; actions: Action[] }> = ({ title, lead, image, caption, actions }) => (
  <section className="cover">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={image.alt}
      fetchPriority="high"
      height={image.height}
      sizes="(min-width: 64rem) max(100vw, 66rem), 110vw"
      src={image.url}
      srcSet={image.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
      width={image.width}
    />
    <div className="wrap">
      <div className="cover-text">
        <h1>{joined(title)}</h1>
        <p className="lead">{joined(lead)}</p>
        <Buttons actions={actions} />
        <p className="cover-caption">
          <Md>{caption}</Md>
        </p>
      </div>
    </div>
  </section>
)
