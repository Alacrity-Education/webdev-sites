import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; id?: string; text?: string[]; list?: string[]; image: Media; fit?: 'contain'; caption?: string; actions?: Action[]; tone?: 'pale' }

/** Text beside one photo. */
export const Split: React.FC<Props> = ({ title, id, text, list, image, fit, caption, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Bullets list={list} />
        <Buttons actions={actions} />
      </div>
      <figure className={fit ? 'fit' : undefined}>
        <Picture media={image} />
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
