import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Photo } from '@/types'

type Item = { title: string; text: string }

/** The two ways to release butterflies, the displays, and one large photo. */
export const Variants: React.FC<{ title: string; items: Item[]; extra: Item; after: string; photo: Photo }> = ({ title, items, extra, after, photo }) => (
  <section className="band tone-pale">
    <div className="wrap variants">
      <Picture focus={photo.focus} media={photo.image} />
      <div className="variants-text">
        <h2>{joined(title)}</h2>
        {items.map((i) => (
          <div className="variant" key={i.title}>
            <h3>{i.title}</h3>
            <p>{joined(i.text)}</p>
          </div>
        ))}
        <div className="variant">
          <h3>{extra.title}</h3>
          <p>{joined(extra.text)}</p>
        </div>
      </div>
      <p className="after">{joined(after)}</p>
    </div>
  </section>
)
