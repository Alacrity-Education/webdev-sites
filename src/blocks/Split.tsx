import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Text beside one or two pictures; `small` keeps small pictures at their own size. */
export const Split: React.FC<{ title: string; id?: string; text?: string[]; list?: string[]; images: Media[]; caption?: string; actions?: Action[]; tone?: 'pale' | 'sun'; small?: boolean }> = ({
  title,
  id,
  text,
  list,
  images,
  caption,
  actions,
  tone,
  small,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${small ? ' split-small' : ''}`}>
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
        <Buttons actions={actions} />
      </div>
      <figure>
        <div className="shots">
          {images.map((m) => (
            <Picture key={m.id} media={m} />
          ))}
        </div>
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
