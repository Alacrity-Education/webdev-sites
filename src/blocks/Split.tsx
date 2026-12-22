import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Lang, Media, Photo } from '@/types'
import { PhotoGrid } from './Gallery'
import { Missing } from './Placeholder'

type Props = {
  lang: Lang
  title: string
  id?: string
  text?: string[]
  list?: string[]
  image: Media
  focus?: string
  /** Photo on the left on wide screens. */
  flip?: boolean
  actions?: Action[]
  missing?: { title: string; text: string }
  /** More photos in a row below. */
  more?: Photo[]
  tone?: 'pale'
}

/** Text, with an optional list, beside one photo. */
export const Split: React.FC<Props> = ({ lang, title, id, text, list, image, focus, flip, actions, missing, more, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap stack">
      <div className={`split${flip ? ' flip' : ''}`}>
        <div className="prose">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
          {list && (
            <ul className="ruled">
              {list.map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </ul>
          )}
          {missing && <Missing {...missing} lang={lang} />}
          <Buttons actions={actions} />
        </div>
        <figure>
          <Picture focus={focus} media={image} />
        </figure>
      </div>
      {more && <PhotoGrid items={more} />}
    </div>
  </section>
)
