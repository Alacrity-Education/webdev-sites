import React from 'react'
import { Buttons, Picture } from '@/components/ui'
import type { Action, Lang, Media } from '@/types'

/** First screen of the home page, on cream: the title across the top, then the photo at its own size with the text beside it. */
export const Hero: React.FC<{ title: string; lead: string; image: Media; actions: Action[]; lang: Lang }> = ({
  title,
  lead,
  image,
  actions,
  lang,
}) => (
  <section className="hero">
    <div className="wrap">
      <h1>{title}</h1>
      <Picture eager media={image} />
      <div className="hero-text">
        <p className="lead">{lead}</p>
        <Buttons actions={actions} lang={lang} />
      </div>
    </div>
  </section>
)
