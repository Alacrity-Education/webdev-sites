import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Doc = { label: string; href?: string; about?: string; meta?: string }

/** Documents on the company's own website. One without an address is only named. */
export const Documents: React.FC<SectionProps & { items: Doc[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="docs">
      {items.map((d) => (
        <li key={d.label}>
          <div>
            {d.href ? <A href={d.href}>{joined(d.label)}</A> : <strong>{joined(d.label)}</strong>}
            {d.about && (
              <p>
                <Md>{d.about}</Md>
              </p>
            )}
          </div>
          {d.meta && <span className="docs-meta">{d.meta}</span>}
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
