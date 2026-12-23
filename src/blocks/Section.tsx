import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

export type SectionProps = {
  id?: string
  title?: string
  text?: string[]
  tone?: 'plain' | 'pale'
  /** What the company still has to supply. */
  missing?: string
  /** Where the facts come from and when they were read. */
  source?: string
  actions?: Action[]
}

export const End: React.FC<Pick<SectionProps, 'actions' | 'source' | 'missing'>> = ({ actions, source, missing }) => (
  <>
    {actions && <Buttons actions={actions} outlined />}
    {missing && (
      <p className="placeholder">
        <strong>De completat:</strong> <Md>{missing}</Md>
      </p>
    )}
    {source && (
      <p className="source">
        <Md>{source}</Md>
      </p>
    )}
  </>
)

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, text, tone, id, children, ...end }) => (
  <section className={`band${tone === 'pale' ? ' pale' : ''}`} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head stack">
          {title && <h2>{title}</h2>}
          <Paragraphs text={text} />
        </div>
      )}
      {children}
      <End {...end} />
    </div>
  </section>
)
