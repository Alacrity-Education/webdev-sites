import React from 'react'
import { type Kind, GateDrawing } from '@/components/Drawings'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { kind: Kind; title: string; href: string; text?: string; models?: { name: string; limit: string }[] }

/** Automation by what has to move: a drawing, the models and what each one is made for. */
export const Gates: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className={`gates gates-${items.length}`}>
      {items.map((i) => (
        <li key={i.href}>
          <GateDrawing kind={i.kind} />
          <h3>
            <A href={i.href}>{joined(i.title)}</A>
          </h3>
          {i.text && <p>{joined(i.text)}</p>}
          {i.models && (
            <dl>
              {i.models.map((m) => (
                <div key={m.name}>
                  <dt>{m.name}</dt>
                  <dd>{joined(m.limit)}</dd>
                </div>
              ))}
            </dl>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
