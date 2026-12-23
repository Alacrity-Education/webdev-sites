import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; id?: string; tone?: 'pale'; text?: string[]; items?: string[]; after?: string[]; actions?: Action[]; media: Media; flip?: boolean }

/** Photograph beside text, with an optional list. `flip` puts the photograph first on wide screens. */
export const PhotoText: React.FC<Props> = ({ title, id, tone, text, items, after, actions, media, flip }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap photo-text${flip ? ' flip' : ''}`}>
      <div className="photo-text-body">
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
        <Paragraphs text={after} />
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={media} sizes="(min-width: 900px) 32rem, 92vw" />
      </figure>
    </div>
  </section>
)
