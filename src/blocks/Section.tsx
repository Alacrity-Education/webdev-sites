import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

export type SectionProps = { title?: string; id?: string; intro?: string[]; tone?: 'pale' }

/** Every section of a page: heading, optional intro, content, on white or on the pale tint.
 *  `beside` puts the heading on the left and the content on the right on wide screens. */
export const Section: React.FC<SectionProps & { beside?: boolean; aside?: React.ReactNode; children?: React.ReactNode }> = ({
  title,
  id,
  intro,
  tone,
  beside,
  aside,
  children,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={beside ? 'wrap group' : 'wrap stack'}>
      {(title || intro || aside) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={intro} />
          {aside}
        </div>
      )}
      {children}
    </div>
  </section>
)
