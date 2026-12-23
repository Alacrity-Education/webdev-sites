import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = {
  title: string
  id?: string
  text: string[]
  list?: string[]
  /** The list explains the numbers in the picture. */
  numbered?: boolean
  image: Media
  /** A drawing: shown whole, not cropped. */
  whole?: boolean
  focus?: string
  caption?: string
  actions?: Action[]
  tone?: 'pale'
}

/** Text, with an optional list, beside one photo. */
export const Split: React.FC<Props> = ({ title, id, text, list, numbered, image, whole, focus, caption, actions, tone }) => {
  const List = numbered ? 'ol' : 'ul'
  return (
    <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
      <div className="wrap split">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
          {list && (
            <List className={numbered ? 'numbers' : 'bullets'}>
              {list.map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </List>
          )}
          <Buttons actions={actions} />
        </div>
        <figure className={whole ? 'whole' : undefined}>
          <Picture focus={focus} media={image} sizes="(max-width: 896px) 100vw, 600px" />
          {caption && <figcaption>{joined(caption)}</figcaption>}
        </figure>
      </div>
    </section>
  )
}
