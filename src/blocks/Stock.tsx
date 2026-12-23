import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; id?: string; tone?: 'pale'; text: string[]; caption: string; items: string[]; after?: string[]; image: Media; actions?: Action[] }

/** What the timber yard sells, as the rows of a board, beside its photo. */
export const Stock: React.FC<Props> = ({ title, id, tone, text, caption, items, after, image, actions }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap stock">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Paragraphs text={after} />
        <Buttons actions={actions} />
      </div>
      <div className="stock-list">
        <h3>{joined(caption)}</h3>
        <ul>
          {items.map((i) => (
            <li key={i}>{joined(i)}</li>
          ))}
        </ul>
      </div>
      <Picture className="stock-photo" media={image} />
    </div>
  </section>
)
