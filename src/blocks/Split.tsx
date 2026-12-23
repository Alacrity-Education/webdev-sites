import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title?: string; text?: string[]; list?: string[]; after?: string[]; image: Media; dim?: boolean; caption?: string; actions?: Action[]; tone?: 'pale' }

/** Text beside one photo, which is never enlarged past its own size. */
export const Split: React.FC<Props> = ({ title, text, list, after, image, dim, caption, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap split">
      <div className="prose">
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs text={text} />
        <Bullets list={list} />
        <Paragraphs text={after} />
        <Buttons actions={actions} />
      </div>
      <figure style={{ maxWidth: image.width }}>
        <Picture className={dim ? 'dim' : undefined} media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)

export const Bullets: React.FC<{ list?: string[] }> = ({ list }) =>
  list ? (
    <ul className="bullets">
      {list.map((l, i) => (
        <li key={i}>
          <Md>{l}</Md>
        </li>
      ))}
    </ul>
  ) : null
