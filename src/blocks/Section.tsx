import React from 'react'
import type { Action } from '@/types'
import { Buttons, joined, Paragraphs } from '@/components/Md'

export type SectionProps = {
  title?: string
  id?: string
  intro?: string[]
  /** Text after the content. */
  outro?: string[]
  actions?: Action[]
  tone?: 'grey' | 'gold'
}

/** Every section of a page: heading, optional intro, content, optional closing text and buttons. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({
  title,
  id,
  intro,
  outro,
  actions,
  tone,
  children,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap stack">
      {(title || intro) && (
        <div className="prose">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={intro} />
        </div>
      )}
      {children}
      {(outro || actions) && (
        <div className="prose">
          <Paragraphs text={outro} />
          <Buttons actions={actions} />
        </div>
      )}
    </div>
  </section>
)
