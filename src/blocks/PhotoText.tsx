import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Lang, Media } from '@/types'

type Props = { title: string; id?: string; tone?: 'pale'; text?: string[]; list?: string[]; actions?: Action[]; photos: Media[]; flip?: boolean; lang: Lang }

/** Text beside one or two photos. */
export const PhotoText: React.FC<Props> = ({ title, id, tone, text, list, actions, photos, flip, lang }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap photo-text${flip ? ' flip' : ''}`}>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {list && (
          <ul className="bullets">
            {list.map((t) => (
              <li key={t}>
                <Md>{t}</Md>
              </li>
            ))}
          </ul>
        )}
        <Buttons actions={actions} />
      </div>
      <div className={photos.length > 1 ? 'photos two' : 'photos'}>
        {photos.map((m) => (
          <Picture key={m.id} lang={lang} media={m} />
        ))}
      </div>
    </div>
  </section>
)
