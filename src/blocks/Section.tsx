import React from 'react'
import { Paragraphs } from '@/components/Md'

export type SectionProps = { id?: string; title?: string; text?: string[]; tone?: 'plain' | 'pale' }

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, text, tone, id, children }) => (
  <section className={`band${tone === 'pale' ? ' pale' : ''}`} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head stack">
          {title && <h2>{title}</h2>}
          <Paragraphs text={text} />
        </div>
      )}
      {children}
    </div>
  </section>
)

/** One small line under a section: the date of a list, or a request to phone. */
export const Source: React.FC<{ children: React.ReactNode }> = ({ children }) => <p className="source">{children}</p>

/** Something the clinic still has to supply. */
export const Missing: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="placeholder">
    <strong>De completat:</strong> {children}
  </p>
)
