import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Step = { title: string; text?: string; time?: string; href?: string }

/** Stages in their order, on one line of stitching. `time` stands above the line. */
export const Steps: React.FC<SectionProps & { items: Step[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ol className={`steps${items.some((s) => s.time) ? ' has-times' : ''}`} style={{ '--n': items.length } as React.CSSProperties}>
      {items.map((s) => (
        <li key={s.title}>
          <h3>{s.href ? <A href={s.href}>{s.title}</A> : s.title}</h3>
          {s.time && <p className="step-time">{joined(s.time)}</p>}
          {s.text && (
            <p className="step-text">
              <Md>{s.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ol>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
