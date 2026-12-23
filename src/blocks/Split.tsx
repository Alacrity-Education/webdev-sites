import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Text beside one photo. */
export const Split: React.FC<{ title: string; id?: string; text: string[]; list?: string[]; note?: string; image: Media; focus?: string; caption?: string; actions?: Action[]; tone?: 'pale' }> = ({ title, id, text, list, note, image, focus, caption, actions, tone }) => (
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
        {note && (
          <p className="note">
            <Md>{note}</Md>
          </p>
        )}
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture focus={focus} media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
