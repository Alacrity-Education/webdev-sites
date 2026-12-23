import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** The company's own short list of products, beside its photo. */
export const Products: React.FC<{ items: string[]; image: Media; caption: string; text?: string[]; actions?: Action[] }> = ({ items, image, caption, text, actions }) => (
  <section className="band">
    <div className="wrap products">
      <div>
        <ul>
          {items.map((i) => (
            <li key={i}>{joined(i)}</li>
          ))}
        </ul>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={image} />
        <figcaption>{joined(caption)}</figcaption>
      </figure>
    </div>
  </section>
)
