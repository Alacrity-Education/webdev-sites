import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Action, Photo as PhotoData } from '@/types'
import { Bullets } from './Bullets'

type Props = { title: string; text?: string[]; list?: string[]; image: PhotoData; actions?: Action[]; tone?: 'pale' }

/** Text beside a photo. */
export const Split: React.FC<Props> = ({ title, text, list, image, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {list && <Bullets list={list} />}
        <Buttons actions={actions} />
      </div>
      <Photo photo={image} />
    </div>
  </section>
)
