import React from 'react'
import { Bullets, Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Lang, Media } from '@/types'

type Props = { lang: Lang; title: string; id?: string; tone?: 'pale'; text?: string[]; list?: string[]; after?: string[]; actions?: Action[]; photo: Media; caption?: string; flip?: boolean }

/** Text on one side, a photo on the other. */
export const Split: React.FC<Props> = ({ lang, title, id, tone, text, list, after, actions, photo, caption, flip }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${flip ? ' split-flip' : ''}`}>
      <div className="split-text">
        <h2>{joined(title)}</h2>
        <Paragraphs lang={lang} text={text} />
        <Bullets items={list} lang={lang} />
        <Paragraphs lang={lang} text={after} />
        <Buttons actions={actions} lang={lang} />
      </div>
      <figure>
        <Picture lang={lang} media={photo} />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    </div>
  </section>
)
