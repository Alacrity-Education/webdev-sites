import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Action, Photo as PhotoData } from '@/types'

type Props = { title: string; text: string[]; image: PhotoData; actions?: Action[] }

/** Text beside a photo. */
export const Split: React.FC<Props> = ({ title, text, image, actions }) => (
  <section className="band">
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <Photo photo={image} />
    </div>
  </section>
)
