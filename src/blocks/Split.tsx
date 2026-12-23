import React from 'react'
import { Drawing } from '@/components/drawings'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Text, with an optional list, beside one photo or drawing. */
export const Split: React.FC<{ title: string; id?: string; text?: string[]; list?: string[]; image?: Media; focus?: string; drawing?: string; actions?: Action[]; tone?: 'pale'; flip?: boolean }> = ({
  title,
  id,
  text,
  list,
  image,
  focus,
  drawing,
  actions,
  tone,
  flip,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${flip ? ' flip' : ''}`}>
      <div className="split-media">
        {image && <Picture focus={focus} media={image} sizes="(max-width: 896px) 100vw, 600px" />}
        {drawing && <Drawing name={drawing} />}
      </div>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {list && (
          <ul className="checks">
            {list.map((l) => (
              <li key={l}>{joined(l)}</li>
            ))}
          </ul>
        )}
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
