import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

export type SectionProps = { title?: string; id?: string; intro?: string[]; tone?: 'pale' | 'blue'; actions?: Action[]; note?: string; /** Heading on the left, content on the right, on wide screens. */ side?: boolean }

/** Every section of a page: heading, optional intro, content, optional note and buttons, on white, on the pale tint or on the brand blue. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, id, intro, tone, side, actions, note, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}${side ? ' band-side' : ''}`} id={id}>
    <div className="wrap stack">
      {(title || intro) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={intro} />
        </div>
      )}
      {children}
      {note && <p className="note">{joined(note)}</p>}
      <Buttons actions={actions} />
    </div>
  </section>
)
