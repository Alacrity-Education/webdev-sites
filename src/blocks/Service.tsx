import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import type { Photo } from '@/types'

type Props = { id: string; title: string; text: string[]; items?: string[]; photos: Photo[]; tone?: 'pale' }

/** One service in full: text on the left, small photos on the right. */
export const Service: React.FC<Props> = ({ id, title, text, items, photos, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {items && (
          <ul className="list">
            {items.map((t) => (
              <li key={t}>{joined(t)}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="photos">
        {photos.map((p) => (
          <Captioned key={p.image.id} photo={p} />
        ))}
      </div>
    </div>
  </section>
)
