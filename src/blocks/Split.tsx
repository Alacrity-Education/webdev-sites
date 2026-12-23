import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Text, with an optional list, beside one photo. */
export const Split: React.FC<{ title: string; id?: string; text: string[]; list?: string[]; after?: string[]; image: Media; focus?: string; caption?: string; actions?: Action[]; tone?: 'pale' }> = ({
  title,
  id,
  text,
  list,
  after,
  image,
  focus,
  caption,
  actions,
  tone,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <figure>
        <Picture focus={focus} media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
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
        <Paragraphs text={after} />
        <Buttons actions={actions} quiet />
      </div>
    </div>
  </section>
)
