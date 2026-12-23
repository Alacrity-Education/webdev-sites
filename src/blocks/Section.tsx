import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** `split` puts the heading on the left and the content on the right, on the columns of the front page's first screen. */
export type SectionProps = { split?: boolean; title?: string; id?: string; intro?: string[]; tone?: 'pale'; actions?: Action[]; note?: string }

/** Every section of a page: heading, optional intro, content, optional note and buttons, on white or on the pale tint. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ split, title, id, intro, tone, actions, note, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap ${split ? 'split' : 'stack'}`}>
      {(title || intro) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={intro} />
        </div>
      )}
      <div className="stack">
        {children}
        {note && <p className="note">{joined(note)}</p>}
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
