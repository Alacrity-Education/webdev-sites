import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

/** Text beside one small photo. */
export const Split: React.FC<{ title: string; id?: string; text: string[]; image: Media; tone?: 'pale' }> = ({ title, id, text, image, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ' band-first'}`} id={id}>
    <div className="wrap split">
      <div>
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <Picture media={image} />
    </div>
  </section>
)
