import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Photo } from '@/types'

/** Text beside two small photos that belong together, such as before and after. */
export const Pair: React.FC<{ title: string; text: string[]; photos: Photo[]; actions?: Action[]; tone?: 'pale' }> = ({ title, text, photos, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap pair">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <div className="pair-photos">
        {photos.map((p) => (
          <figure key={p.image.id}>
            <Picture media={p.image} />
            {p.caption && <figcaption>{p.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </div>
  </section>
)
