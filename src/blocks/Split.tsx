import React from 'react'
import { Art, type ArtProps } from '@/components/Art'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** Text beside a drawing; `flip` puts the drawing first on wide screens. */
export const Split: React.FC<{ title: string; id?: string; text?: string[]; list?: string[]; art: ArtProps; actions?: Action[]; tone?: 'pale'; flip?: boolean }> = ({ title, id, text, list, art, actions, tone, flip }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${flip ? ' flip' : ''}`}>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs list={list} text={text} />
        <Buttons actions={actions} />
      </div>
      <Art {...art} />
    </div>
  </section>
)
