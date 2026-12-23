import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Lang, Media } from '@/types'

type Step = { title: string; text: string }

/** A photo from the works beside text or a short list of steps. */
export const Split: React.FC<{ lang: Lang; title: string; id?: string; text?: string[]; steps?: Step[]; image: Media; focus?: string; actions?: Action[]; tone?: 'pale' }> = ({
  lang,
  title,
  id,
  text,
  steps,
  image,
  focus,
  actions,
  tone,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {steps && (
          <dl className="steps">
            {steps.map((s) => (
              <div key={s.title}>
                <dt>{joined(s.title)}</dt>
                <dd>{joined(s.text)}</dd>
              </div>
            ))}
          </dl>
        )}
        <Buttons actions={actions} quiet />
      </div>
      <Picture focus={focus} lang={lang} media={image} />
    </div>
  </section>
)
