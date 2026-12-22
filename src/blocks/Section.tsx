import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

export type SectionProps = { title?: string; id?: string; intro?: string[]; tone?: 'pale'; status?: string }

/** Every section of a page: heading, optional intro, content, on white or on the pale tint. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, id, intro, tone, status, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap stack">
      {(title || intro) && (
        <div className="section-head">
          {title && (
            <h2>
              {joined(title)}
              {status && <span className="tag tag-past">{status}</span>}
            </h2>
          )}
          <Paragraphs text={intro} />
        </div>
      )}
      {children}
    </div>
  </section>
)
