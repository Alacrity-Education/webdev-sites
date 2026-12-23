import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

type Item = { title: string; text?: string[]; list?: string[]; image?: Media; caption?: string }

/** Products described in words, each beside its photo. */
export const Equipment: React.FC<{ items: Item[] }> = ({ items }) => (
  <section className="band">
    <div className="wrap stack">
      {items.map((i) => (
        <article className="equipment" key={i.title}>
          <div className="prose">
            <h2>{joined(i.title)}</h2>
            <Paragraphs text={i.text} />
            {i.list && (
              <ul className="bullets">
                {i.list.map((l) => (
                  <li key={l}>{joined(l)}</li>
                ))}
              </ul>
            )}
          </div>
          {i.image && (
            <figure>
              <Picture media={i.image} />
              {i.caption && <figcaption>{joined(i.caption)}</figcaption>}
            </figure>
          )}
        </article>
      ))}
    </div>
  </section>
)
