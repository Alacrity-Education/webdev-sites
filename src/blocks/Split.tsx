import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Action, Photo as PhotoData } from '@/types'

type Props = { title: string; text: string[]; image: PhotoData; actions?: Action[]; tone?: 'pale' }

/** Text beside a photo. */
export const Split: React.FC<Props> = ({ title, text, image, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap split">
      <Photo photo={image} />
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
