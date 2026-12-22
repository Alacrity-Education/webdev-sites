import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action, Lang } from '@/types'

export const Prose: React.FC<{ lang: Lang; title?: string; text?: string[]; list?: string[]; note?: string; actions?: Action[] }> = ({ lang, title, text, list, note, actions }) => (
  <section className="band wrap">
    <div className="prose">
      {title && <h2>{joined(title)}</h2>}
      <Paragraphs lang={lang} list={list} text={text} />
      {note && <p className="note">{joined(note)}</p>}
      <Buttons actions={actions} lang={lang} />
    </div>
  </section>
)
