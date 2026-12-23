import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; id?: string; text?: string[]; items?: Fact[]; after?: string[]; image: Media; caption?: string; actions?: Action[]; tone?: 'pale'; flip?: boolean }

/** Text, with labels and values if needed, beside one photo. `flip` puts the photo first on wide screens. */
export const Split: React.FC<Props> = ({ title, id, text, items, after, image, caption, actions, tone, flip }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${flip ? ' flip' : ''}`}>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {items && <FactList items={items} />}
        <Paragraphs text={after} />
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
