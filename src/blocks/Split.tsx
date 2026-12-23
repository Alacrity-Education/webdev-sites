import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { type Missing, PlaceholderBox } from './Placeholder'

type Props = {
  title: string
  id?: string
  text?: string[]
  list?: string[]
  after?: string[]
  image?: Media
  caption?: string
  actions?: Action[]
  placeholder?: Missing
  tone?: 'pale'
}

/** Text beside one photo, or a heading beside its text when there is no photo. */
export const Split: React.FC<Props> = ({ title, id, text, list, after, image, caption, actions, placeholder, tone }) => {
  const heading = <h2>{joined(title)}</h2>
  const body = (
    <>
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
      {placeholder && <PlaceholderBox {...placeholder} />}
    </>
  )
  return (
    <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
      <div className={`wrap split${image ? '' : ' split-text'}`}>
        {image ? (
          <>
            <div className="prose">
              {heading}
              {body}
            </div>
            <figure>
              <Picture media={image} />
              {caption && <figcaption>{joined(caption)}</figcaption>}
            </figure>
          </>
        ) : (
          <>
            {heading}
            <div className="prose">{body}</div>
          </>
        )}
      </div>
    </section>
  )
}
