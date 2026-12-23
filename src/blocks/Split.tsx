import React from 'react'
import { Drawing } from '@/components/Drawing'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** Text beside one drawing. */
export const Split: React.FC<{ title: string; id?: string; text: string[]; drawing: string; actions?: Action[]; tone?: 'pale' }> = ({
  title,
  id,
  text,
  drawing,
  actions,
  tone,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <Drawing name={drawing} />
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
