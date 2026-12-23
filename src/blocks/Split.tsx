import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Text beside one photo. */
export const Split: React.FC<{ title: string; id?: string; text: string[]; list?: string[]; image: Media; caption?: string; actions?: Action[]; tone?: 'pale' }> = ({ title, id, text, list, image, caption, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {list && (
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        )}
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture className="tile" media={image} sizes="(max-width: 56rem) 100vw, 36rem" />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
