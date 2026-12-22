import React from 'react'
import type { Media } from '@/types'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'

/** Text beside one photo. */
export const Split: React.FC<{ title: string; id?: string; text: string[]; image: Media; tone?: 'pale' }> = ({ title, id, text, image, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <Picture className="split-image" media={image} />
    </div>
  </section>
)
