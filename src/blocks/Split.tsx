import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Text beside one photo. `whole` shows a small or drawn picture uncropped. */
export const Split: React.FC<{ title: string; id?: string; text: string[]; list?: string[]; image: Media; caption?: string; actions?: Action[]; tone?: 'pale'; whole?: boolean; focus?: string }> = ({ title, id, text, list, image, caption, actions, tone, whole, focus }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {list && (
          <ul className="bullets">
            {list.map((l, i) => (
              <li key={i}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        )}
        <Buttons actions={actions} />
      </div>
      <figure className={whole ? 'whole' : undefined}>
        <Picture focus={focus} media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
