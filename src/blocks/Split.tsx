import React from 'react'
import type { Action, Media } from '@/types'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'

/** Text beside one photo, cropped to 4:3 (`photo`) or shown whole (`tall`). */
export const Split: React.FC<{
  title: string
  id?: string
  text: string[]
  image: Media
  focus?: string
  shape?: 'photo' | 'tall'
  flip?: boolean
  actions?: Action[]
  tone?: 'pale'
}> = ({ title, id, text, image, focus, shape = 'photo', flip, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split split-${shape}${flip ? ' split-flip' : ''}`}>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <Picture className="split-image" focus={focus} media={image} />
    </div>
  </section>
)
