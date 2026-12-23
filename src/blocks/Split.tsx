import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Text, with an optional list, beside one photo. `whole`: a document, shown uncropped. */
export const Split: React.FC<{ title: string; id?: string; text: string[]; list?: string[]; image: Media; focus?: string; caption?: string; actions?: Action[]; tone?: 'pale'; whole?: boolean }> = ({
  title,
  id,
  text,
  list,
  image,
  focus,
  caption,
  actions,
  tone,
  whole,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <figure className={whole ? 'whole' : undefined}>
        <Picture focus={focus} media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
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
        <Buttons actions={actions} quiet />
      </div>
    </div>
  </section>
)
