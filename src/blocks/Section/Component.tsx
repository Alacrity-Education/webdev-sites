import React from 'react'
import { Paragraphs } from '@/components/Md'

export type SectionProps = { title?: string; id?: string; intro?: string[]; tone?: 'mint' | 'deep' }

/** Heading in the left column, content in the right one; stacked on phones. */
export const Section: React.FC<SectionProps & { className?: string; wide?: boolean; children?: React.ReactNode }> = ({
  title,
  id,
  intro,
  tone,
  wide,
  className = '',
  children,
}) => (
  <section id={id} className={`band${tone ? ` tone-${tone}` : ''} ${className}`}>
    <div className={`wrap ${wide ? 'stack' : 'columns'}`}>
      {(title || intro) && (
        <div className="section-head">
          {title && <h2>{title}</h2>}
          {intro && (
            <div className="intro">
              <Paragraphs text={intro} />
            </div>
          )}
        </div>
      )}
      <div className="section-body">{children}</div>
    </div>
  </section>
)
