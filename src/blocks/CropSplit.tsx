import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Crop } from '@/components/Picture'
import type { Action, Media, Window } from '@/types'

/** Text beside one photo, or beside one part of it. */
export const CropSplit: React.FC<{ title: string; text: string[]; image: Media; window: Window; tone?: 'pale'; actions?: Action[] }> = ({ title, text, image, window, tone, actions }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <Crop alt={image.alt} media={image} window={window} />
    </div>
  </section>
)
