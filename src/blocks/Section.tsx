import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

export type SectionProps = { id?: string; title?: string; text?: string[]; tone?: 'pale' | 'deep'; actions?: Action[] }

/** Title and text, then the content, then the buttons. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, text, tone, id, actions, children }) => (
  <section className={`band${tone ? ` ${tone}` : ''}`} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head stack">
          {title && <h2>{title}</h2>}
          <Paragraphs text={text} />
        </div>
      )}
      {children}
      <Buttons actions={actions} />
    </div>
  </section>
)

export const Rows: React.FC<{ items: string[]; /** One or two words each: side by side on wide screens. */ short?: boolean }> = ({ items, short }) => (
  <ul className={short ? 'rows rows-short' : 'rows'}>
    {items.map((i) => (
      <li key={i}>
        <Md>{i}</Md>
      </li>
    ))}
  </ul>
)
