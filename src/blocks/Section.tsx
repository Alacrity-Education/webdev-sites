import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

export type SectionProps = { title?: string; id?: string; intro?: string[]; tone?: 'pale'; actions?: Action[]; note?: string; /** Heading on the left, text on the right, on wide screens. */ split?: boolean }

/** Every section of a page: heading, optional intro, content, optional note and buttons, on white or on the pale tint. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, id, intro, tone, split, actions, note, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}${split ? ' split' : ''}`} id={id}>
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
