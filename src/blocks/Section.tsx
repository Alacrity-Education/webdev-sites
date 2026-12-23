import React from 'react'
import { Md } from '@/components/Md'

export type SectionProps = { id?: string; title?: string; text?: string; tone?: 'plain' | 'pale' }

export const Section: React.FC<SectionProps & { children: React.ReactNode }> = ({
  title,
  text,
  tone,
  id,
  children,
}) => (
  <section className={`band${tone === 'pale' ? ' pale' : ''}`} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head">
          {title && <h2>{title}</h2>}
          {text && (
            <p>
              <Md>{text}</Md>
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  </section>
)
