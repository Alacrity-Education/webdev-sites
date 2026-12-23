import React from 'react'
import { Picture } from '@/components/Picture'
import { joined, Md, Paragraphs } from '@/components/Md'
import type { Media } from '@/types'

/** A photograph of the company beside text and a list. */
export const PhotoText: React.FC<{ title: string; id?: string; tone?: 'pale'; text?: string[]; items?: string[]; note?: string; media: Media; caption: string }> = ({ title, id, tone, text, items, note, media, caption }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap photo-text">
      <div className="photo-text-body">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {items && (
          <ul className="bullets bullets-2">
            {items.map((i) => (
              <li key={i}>
                <Md>{i}</Md>
              </li>
            ))}
          </ul>
        )}
        {note && <p className="note">{joined(note)}</p>}
      </div>
      <figure>
        <Picture media={media} />
        <figcaption>{joined(caption)}</figcaption>
      </figure>
    </div>
  </section>
)
