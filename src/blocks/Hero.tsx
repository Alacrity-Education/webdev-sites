import React from 'react'
import { Buttons, Picture } from '@/components/ui'
import type { Action, Lang, Media } from '@/types'

/** First screen of the home page: a flat dark panel beside one large photo. */
export const Hero: React.FC<{ title: string; lead: string; image: Media; actions: Action[]; lang: Lang }> = ({
  title,
  lead,
  image,
  actions,
  lang,
}) => (
  <section className="hero">
    <div className="hero-text">
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      <Buttons actions={actions} lang={lang} />
    </div>
    <Picture className="hero-photo" eager media={image} />
  </section>
)
