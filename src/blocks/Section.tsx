import React from 'react'
import { Md } from '@/components/Md'

export type SectionProps = { title?: string; text?: string; tone?: 'plain' | 'pale' | 'rule'; id?: string }

export const Section: React.FC<SectionProps & { children: React.ReactNode }> = ({ title, text, tone, id, children }) => (
  <section className={`band${tone && tone !== 'plain' ? ` ${tone}` : ''}`} id={id}>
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
