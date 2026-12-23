/* eslint-disable @next/next/no-img-element */
import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Option = { title: string; drawing: string; alt: string; rows: { label: string; text: string }[] }

/** Full or partial service: the same questions answered for both, side by side. */
export const Compare: React.FC<SectionProps & { items: Option[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <div className="compare">
      {items.map((o) => (
        <article className="card" key={o.title}>
          <img alt={o.alt} height={591} loading="lazy" src={o.drawing} width={2101} />
          <h3>{joined(o.title)}</h3>
          <dl>
            {o.rows.map((r) => (
              <div key={r.label}>
                <dt>{joined(r.label)}</dt>
                <dd>{joined(r.text)}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
    {note && (
      <p>
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
