import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; image: Media; caption: string; items: Fact[]; note: string; actions: Action[] }

/** Home page: the photo of the market beside what a buyer and a seller need to know. */
export const Market: React.FC<Props> = ({ title, image, caption, items, note, actions }) => (
  <section className="band">
    <div className="wrap market">
      <figure>
        <Picture media={image} />
        <figcaption>{joined(caption)}</figcaption>
      </figure>
      <div>
        <h2>{joined(title)}</h2>
        <FactList items={items} />
        <p className="note">{joined(note)}</p>
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
