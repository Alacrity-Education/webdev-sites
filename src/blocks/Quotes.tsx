import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Quote = { company: string; id?: string; name: string; role?: string; text: string[]; lang?: string }

const Text: React.FC<{ quote: Quote }> = ({ quote }) => (
  <blockquote lang={quote.lang}>
    {quote.text.map((t) => (
      <p key={t}>{quote.lang ? t : joined(t)}</p>
    ))}
  </blockquote>
)

/** Recommendations as the company publishes them: the client on the left, the words on the right. */
export const Quotes: React.FC<SectionProps & { items: Quote[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="quotes">
      {items.map((q) => (
        <figure id={q.id} key={q.name}>
          <figcaption>
            <h2>{q.company}</h2>
            <span>{q.name}</span>
            {q.role && <span>{q.role}</span>}
          </figcaption>
          <Text quote={q} />
        </figure>
      ))}
    </div>
  </Section>
)

/** One recommendation, large, on the front page. */
export const Quote: React.FC<{ quote: Quote; actions?: Action[] }> = ({ quote, actions }) => (
  <section className="band tone-cyan">
    <div className="wrap">
      <figure className="quote">
        <Text quote={quote} />
        <figcaption>
          <strong>{quote.name}</strong>
          <br />
          {[quote.role, quote.company].filter(Boolean).join(', ')}
        </figcaption>
      </figure>
      <Buttons actions={actions} quiet />
    </div>
  </section>
)
