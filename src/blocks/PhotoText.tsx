import React from 'react'
import { Picture } from '@/components/Picture'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action, Media } from '@/types'

/** A photograph of the company beside text and, where given, a list of links. */
export const PhotoText: React.FC<{ title: string; id?: string; tone?: 'pale'; text?: string[]; links?: Action[]; actions?: Action[]; media: Media; caption: string }> = ({ title, id, tone, text, links, actions, media, caption }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap photo-text">
      <div className="photo-text-body">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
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
