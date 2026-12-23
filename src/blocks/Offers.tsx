import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Photo } from '@/types'

type Offer = { title: string; id: string; text: string[]; photo?: Photo }

/** Several small services on one page: name, text and a photo if there is one. */
export const Offers: React.FC<{ items: Offer[] }> = ({ items }) => (
  <div className="band">
    <div className="wrap offers">
      {items.map((o) => (
        <section id={o.id} key={o.id}>
          <div className="stack-s">
            <h2>{joined(o.title)}</h2>
            <Paragraphs text={o.text} />
          </div>
          {o.photo && (
            <figure>
              <Picture focus={o.photo.focus} media={o.photo.image} />
              {o.photo.caption && <figcaption>{joined(o.photo.caption)}</figcaption>}
            </figure>
          )}
        </section>
      ))}
    </div>
  </div>
)
