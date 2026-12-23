import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = {
  title: string
  id?: string
  tone?: 'pale'
  text?: string[]
  items?: string[]
  image: Media
  caption?: string
  actions?: Action[]
}

/** Text on the left, a picture with its caption on the right. */
export const Figure: React.FC<Props> = ({ title, id, tone, text, items, image, caption, actions }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={image.width < 400 ? 'wrap split split-small' : 'wrap split'}>
      <div className="stack-s">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {items && (
          <ul className="bullets">
            {items.map((i) => (
              <li key={i}>
                <Md>{i}</Md>
              </li>
            ))}
          </ul>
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
