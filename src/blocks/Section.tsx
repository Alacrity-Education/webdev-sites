import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

export type SectionProps = { title?: string; id?: string; intro?: string[]; tone?: 'pale'; actions?: Action[] }

/** Every section of a page: heading, optional intro, content and buttons, on white or on the pale tint. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, id, intro, tone, actions, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap stack">
      {(title || intro) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={intro} />
        </div>
      )}
      {children}
      <Buttons actions={actions} />
    </div>
  </section>
)

export const Bullets: React.FC<{ list?: string[] }> = ({ list }) =>
  list ? (
    <ul className="bullets">
      {list.map((l) => (
        <li key={l}>{joined(l)}</li>
      ))}
    </ul>
  ) : null
