import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

export type SectionProps = { title?: string; id?: string; intro?: string[]; tone?: 'pale' | 'blue' }

/** Every section of a page: heading, optional intro, content, on white, on the pale tint or on the blue of the logo. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, id, intro, tone, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap stack">
      {(title || intro) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={intro} />
        </div>
      )}
      {children}
    </div>
  </section>
)
