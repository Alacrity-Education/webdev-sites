import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import type { SectionProps } from './Section'

type Props = SectionProps & { text?: string[]; bullets?: string[]; media: Media; caption?: string; actions?: Action[] }

/** Text beside a picture. */
export const Split: React.FC<Props> = ({ title, text, bullets, media, caption, actions, tone, id }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div>
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs text={text} />
        {bullets && (
          <ul className="bullets">
            {bullets.map((b) => (
              <li key={b}>
                <Md>{b}</Md>
              </li>
            ))}
          </ul>
        )}
        <Buttons actions={actions} quiet />
      </div>
      <figure>
        <Picture media={media} />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    </div>
  </section>
)
