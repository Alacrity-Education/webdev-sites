import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

export type SectionProps = { title?: string; id?: string; intro?: string[]; tone?: 'pale' }

/** Every section of a page. `beside` puts the heading in a column on the left. */
export const Section: React.FC<SectionProps & { beside?: boolean; children?: React.ReactNode }> = ({ title, id, intro, tone, beside, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={beside ? 'wrap beside' : 'wrap stack'}>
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
