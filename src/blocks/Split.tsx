import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; id?: string; text?: string[]; list?: string[]; facts?: Fact[]; image: Media; focus?: string; caption?: string; actions?: Action[]; tone?: 'pale'; photoFirst?: boolean }

/** Text, with an optional list or facts, beside one photo. */
export const Split: React.FC<Props> = ({ title, id, text, list, facts, image, focus, caption, actions, tone, photoFirst }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${photoFirst ? ' photo-first' : ''}`}>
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
        {facts && <FactList items={facts} />}
        <Buttons actions={actions} quiet />
      </div>
      <figure>
        <Picture focus={focus} media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
