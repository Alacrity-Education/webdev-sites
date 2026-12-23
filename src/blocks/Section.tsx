import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

export type SectionProps = { title?: string; id?: string; intro?: string[]; tone?: 'pale'; wide?: boolean; actions?: Action[] }

/** Every section of a page: heading, intro and buttons on the left, content on the right.
 *  `wide` puts the content under the heading, across the page. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, id, intro, tone, wide, actions, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap ${wide ? 'stack' : 'split'}`}>
      <div className="section-head">
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs text={intro} />
        <Buttons actions={actions} />
      </div>
      <div className="section-body">{children}</div>
    </div>
  </section>
)
