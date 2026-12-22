import React from 'react'
import type { Action, Media } from '@/types'
import { Buttons, Paragraphs } from '@/components/Md'
import { Figure } from '@/components/Picture'

/** Text beside one or two photos. */
export const SplitBlock: React.FC<{
  title: string
  id?: string
  text: string[]
  images: { media: Media; caption?: string }[]
  actions?: Action[]
  tone?: 'mint'
}> = ({ title, id, text, images, actions, tone }) => (
  <section id={id} className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap split">
      <div className="prose">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <div className={`split-images split-images-${images.length}`}>
        {images.map((i) => (
          <Figure key={i.media.id} media={i.media} caption={i.caption} sizes="(min-width: 900px) 50vw, 100vw" />
        ))}
      </div>
    </div>
  </section>
)
