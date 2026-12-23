import React from 'react'
import { Paragraphs } from '@/components/Md'

export type SectionProps = { id?: string; title?: string; text?: string[]; tone?: 'plain' | 'pale' | 'green' }

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, text, tone, id, children }) => (
  <section className={`band${tone && tone !== 'plain' ? ` ${tone}` : ''}`} id={id}>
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
