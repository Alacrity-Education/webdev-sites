import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Photo } from '@/types'

/** The same place in two photos, during and after the work, beside the text. */
export const Pair: React.FC<{ title: string; intro: string[]; photos: Photo[]; actions?: Action[] }> = ({ title, intro, photos, actions }) => (
  <section className="band">
    <div className="wrap pair">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={intro} />
        <Buttons actions={actions} />
      </div>
      {photos.map((p) => (
        <figure key={p.image.id}>
          <Picture media={p.image} />
          <figcaption>{joined(p.caption)}</figcaption>
        </figure>
      ))}
    </div>
  </section>
)
