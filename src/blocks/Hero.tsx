import React from 'react'
import { Buttons, Picture } from '@/components/ui'
import type { Action, Lang, Media } from '@/types'

/** First screen of the home page: one wide photo, with a flat red panel over its lower corner. */
export const Hero: React.FC<{ title: string; lead: string; image: Media; actions: Action[]; lang: Lang }> = ({ title, lead, image, actions, lang }) => (
  <section className="hero">
    <Picture className="hero-photo" eager media={image} />
    <div className="wrap">
      <div className="hero-text">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <Buttons actions={actions} lang={lang} />
      </div>
    </div>
  </section>
)
