import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

export type SectionProps = { id?: string; title?: string; text?: string[]; tone?: 'plain' | 'pale'; actions?: Action[]; missing?: string }

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, text, tone, id, actions, missing, children }) => (
  <section className={`band${tone === 'pale' ? ' pale' : ''}`} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head stack">
          {title && <h2>{title}</h2>}
          <Paragraphs text={text} />
        </div>
      )}
      {children}
      {missing && <Missing text={missing} />}
      {actions && (
        <div className="after">
          <Buttons actions={actions} outlined />
        </div>
      )}
    </div>
  </section>
)

/** Something the centre still has to supply. */
export const Missing: React.FC<{ text: string }> = ({ text }) => (
  <p className="placeholder">
    <strong>De completat:</strong> <Md>{text}</Md>
  </p>
)

export const Dots: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="dots">
    {items.map((i) => (
      <li key={i}>
        <Md>{i}</Md>
      </li>
    ))}
  </ul>
)
