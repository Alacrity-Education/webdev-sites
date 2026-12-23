import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** A numbered list, such as the stages of a turnkey job. `row`: side by side on wide screens, joined by a pipe. */
export const Steps: React.FC<{ title: string; id?: string; tone?: 'pale'; intro?: string[]; steps: string[]; note?: string; row?: boolean; actions?: Action[] }> = ({ title, id, tone, intro, steps, note, row, actions }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap steps-body">
      <h2>{joined(title)}</h2>
      <Paragraphs text={intro} />
      <ol className={row ? 'steps steps-row' : 'steps'}>
        {steps.map((s) => (
          <li key={s}>{joined(s)}</li>
        ))}
      </ol>
      {note && (
        <p>
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </div>
  </section>
)
