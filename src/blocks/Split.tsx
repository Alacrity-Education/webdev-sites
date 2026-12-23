import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Lang, Media } from '@/types'

type Props = { lang: Lang; title: string; id?: string; text: string[]; list?: string[]; image: Media; focus?: string; caption?: string; actions?: Action[]; tone?: 'pale' }

/** Text beside a photo. */
export const Split: React.FC<Props> = ({ lang, title, id, text, list, image, focus, caption, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {list && (
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>{joined(l)}</li>
            ))}
          </ul>
        )}
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture focus={focus} lang={lang} media={image} sizes="(min-width: 60rem) 42rem, 100vw" />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
