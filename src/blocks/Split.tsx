import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = {
  title: string
  id?: string
  tone?: 'pale'
  text: string[]
  list?: string[]
  after?: string[]
  actions?: Action[]
  image: Media
  caption?: string
}

/** Text beside a photo. */
export const Split: React.FC<Props> = ({ title, id, tone, text, list, after, actions, image, caption }) => (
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
        <Paragraphs text={after} />
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={image} sizes="(min-width: 56rem) 34rem, 90vw" />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
