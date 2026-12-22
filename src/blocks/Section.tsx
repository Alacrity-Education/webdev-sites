import React from 'react'
import { Md } from '@/components/Md'

export type SectionProps = { id?: string; title?: string; text?: string; source?: string; tone?: 'plain' | 'pale' }

/** One band of a page: the heading over a thin line, as in the logo, the content, then where it comes from. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ id, title, text, source, tone, children }) => (
  <section className={`band${tone === 'pale' ? ' pale' : ''}`} id={id}>
    <div className="wrap">
      {title && <h2 className="ruled">{title}</h2>}
      {text && (
        <p className="intro">
          <Md>{text}</Md>
        </p>
      )}
      {children}
      {source && (
        <p className="source">
          <Md>{source}</Md>
        </p>
      )}
    </div>
  </section>
)
