import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** What every section of a content page may have around its own part. */
export type SectionProps = {
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale' | 'peach'
  actions?: Action[]
  /** Things the firm still has to supply. */
  missing?: string[]
  source?: string
}

type Props = SectionProps & { children?: React.ReactNode }

/** The title, the text and what follows, without the band around them. */
export const Body: React.FC<Props & { className?: string }> = ({
  className = 'flow',
  title,
  text,
  actions,
  missing,
  source,
  children,
}) => (
  <div className={className}>
    {(title || text) && (
      <div className="head">
        {title && <h2>{title}</h2>}
        <Paragraphs text={text} />
      </div>
    )}
    {children}
    <Buttons actions={actions} />
    {missing && (
      <div className="placeholder">
        <strong>De completat:</strong>
        <ul>
          {missing.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
    )}
    {source && (
      <p className="source">
        <Md>{source}</Md>
      </p>
    )}
  </div>
)

/** One band of a page. */
export const Section: React.FC<Props> = ({ tone, id, ...body }) => (
  <section className={tone ? `band ${tone}` : 'band'} id={id}>
    <Body {...body} className="wrap flow" />
  </section>
)
