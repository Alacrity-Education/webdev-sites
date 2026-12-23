import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; text?: string[]; bullets?: string[]; note?: string; actions?: Action[]; media: Media; caption?: string; flip?: boolean; tone?: 'pale' }

/** Text beside one picture. */
export const Split: React.FC<Props> = ({ title, text, bullets, note, actions, media, caption, flip, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className={`wrap split${flip ? ' split-flip' : ''}`}>
      <div>
        <h2>{joined(title)}</h2>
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
        {note && (
          <p className="note">
            <Md>{note}</Md>
          </p>
        )}
        <Buttons actions={actions} quiet />
      </div>
      <figure>
        <Picture media={media} />
        {caption && <figcaption className="note">{caption}</figcaption>}
      </figure>
    </div>
  </section>
)
