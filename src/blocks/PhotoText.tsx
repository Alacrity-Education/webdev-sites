import React from 'react'
import { Picture } from '@/components/Picture'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action, Media } from '@/types'

type Props = { title: string; id?: string; tone?: 'pale'; wide?: boolean; text?: string[]; items?: string[]; after?: string[]; links?: Action[]; actions?: Action[]; media: Media; caption: string }

/** A picture beside text, a list or links. `wide` gives the picture the larger column. */
export const PhotoText: React.FC<Props> = ({ title, id, tone, wide, text, items, after, links, actions, media, caption }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={wide ? 'wrap photo-text photo-wide' : 'wrap photo-text'}>
      <div className="photo-text-body">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {items && (
          <ul className="bullets">
            {items.map((i) => (
              <li key={i}>{joined(i)}</li>
            ))}
          </ul>
        )}
        <Paragraphs text={after} />
        {links && (
          <ul className="link-list">
            {links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{joined(l.label)}</A>
              </li>
            ))}
          </ul>
        )}
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={media} />
        <figcaption>{joined(caption)}</figcaption>
      </figure>
    </div>
  </section>
)
