import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

export type SectionProps = { title?: string; id?: string; intro?: string[]; tone?: 'pale' }

/** Every section of a page: heading, optional intro, content, on white or on the pale tint.
 *  `beside` sets the heading (and `after`) to the left of the content on wide screens. */
export const Section: React.FC<SectionProps & { beside?: boolean; after?: React.ReactNode; children?: React.ReactNode }> = ({ title, id, intro, tone, beside, after, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={beside ? 'wrap beside' : 'wrap stack'}>
      {(title || intro) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={intro} />
          {beside && after}
        </div>
      )}
      {children}
      {!beside && after}
    </div>
  </section>
)
