import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Drawing, type DrawingName } from '@/drawings'
import type { Action, Media } from '@/types'

type Props = {
  title: string
  id?: string
  tone?: 'pale'
  text: string[]
  list?: string[]
  after?: string[]
  actions?: Action[]
  /** One drawing, or the firm's own photos. */
  drawing?: DrawingName
  photos?: Media[]
  caption?: string
}

/** Text beside a drawing or beside photos. */
export const Split: React.FC<Props> = ({ title, id, tone, text, list, after, actions, drawing, photos, caption }) => (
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
        {drawing && <Drawing name={drawing} />}
        {photos && (
          <div className="photos">
            {photos.map((p) => (
              <Picture key={p.id} media={p} />
            ))}
          </div>
        )}
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
