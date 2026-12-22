import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Photos } from '@/components/Photos'
import type { Action, Photo } from '@/types'

/** Text or a list, with one to three small photos beside it: equipment for rent, and each kind of work. */
export const Beside: React.FC<{
  title?: string
  id?: string
  text?: string[]
  list?: string[]
  after?: string[]
  photos: Photo[]
  actions?: Action[]
  /** A narrow list, so three photos fit in one row. */
  narrow?: boolean
  tone?: 'pale'
}> = ({ title, id, text, list, after, photos, actions, narrow, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap beside${narrow ? ' beside-narrow' : ''}`}>
      <div className="prose">
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs text={text} />
        {list && (
          <ul className="pavers">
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
      <Photos photos={photos} />
    </div>
  </section>
)
