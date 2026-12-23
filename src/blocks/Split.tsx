import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = {
  title: string
  id?: string
  text?: string[]
  /** `big` sets the list in large rows, for the names a visitor looks for first. */
  list?: string[]
  big?: boolean
  note?: string
  image: Media
  caption?: string
  actions?: Action[]
  tone?: 'pale'
  /** Photo on the left on wide screens; on a phone the text always comes first. */
  flip?: boolean
}

/** Text beside one photo. */
export const Split: React.FC<Props> = ({ title, id, text, list, big, note, image, caption, actions, tone, flip }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${flip ? ' flip' : ''}`}>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {list && (
          <ul className={big ? 'names' : 'bullets'}>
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
        <Picture media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
