import React from 'react'
import { Bullets, Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Image, Lang } from '@/types'

type Props = { lang: Lang; title: string; id?: string; text?: string[]; list?: string[]; after?: string[]; image: Image; actions?: Action[]; tone?: 'pale'; flip?: boolean }

/** Text beside one cut-out picture. */
export const Split: React.FC<Props> = ({ lang, title, id, text, list, after, image, actions, tone, flip }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={flip ? 'wrap split split-flip' : 'wrap split'}>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs lang={lang} text={text} />
        <Bullets items={list} lang={lang} />
        <Paragraphs lang={lang} text={after} />
        <Buttons actions={actions} lang={lang} />
      </div>
      <div className="split-shot">
        <Picture image={image} />
        {image.caption && <p className="shot-note">{image.caption}</p>}
      </div>
    </div>
  </section>
)
