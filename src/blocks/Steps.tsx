import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Things that happen in this order. `water` colours the numbers like the basins on the home page. */
export const Steps: React.FC<SectionProps & { water?: boolean; items: { title: string; text?: string[] }[]; note?: string }> = ({ water, items, note, ...section }) => (
  <Section {...section}>
    <ol className={water ? 'steps steps-water' : 'steps'}>
      {items.map((s) => (
        <li key={s.title}>
          <div>
            {s.text ? <h3>{joined(s.title)}</h3> : <p>{joined(s.title)}</p>}
            <Paragraphs text={s.text} />
          </div>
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
