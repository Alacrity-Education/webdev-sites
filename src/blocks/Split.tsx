import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Lang, Media } from '@/types'

type Props = { lang: Lang; title: string; id?: string; text: string[]; note?: string; image: Media; actions?: Action[]; flip?: boolean }

/** Text beside one photo; `flip` puts the photo first on wide screens. */
export const Split: React.FC<Props> = ({ lang, title, id, text, note, image, actions, flip }) => (
  <section className="band" id={id}>
    <div className={`wrap split${flip ? ' flip' : ''}`}>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs lang={lang} text={text} />
        {note && (
          <p className="note">
            <Md lang={lang}>{note}</Md>
          </p>
        )}
        <Buttons actions={actions} lang={lang} />
      </div>
      <Picture lang={lang} media={image} />
    </div>
  </section>
)
