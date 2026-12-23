import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Text beside one photo. `cutout` is for product pictures on white, shown whole. */
export const Split: React.FC<{
  title: string
  id?: string
  text: string[]
  list?: string[]
  after?: string[]
  image: Media
  caption?: string
  actions?: Action[]
  tone?: 'pale'
  cutout?: boolean
  flip?: boolean
}> = ({ title, id, text, list, after, image, caption, actions, tone, cutout, flip }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${cutout ? ' split-cutout' : ''}${flip ? ' split-flip' : ''}`}>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {list && (
          <ul className="bullets">
            {list.map((l, i) => (
              <li key={i}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        )}
        <Paragraphs text={after} />
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
