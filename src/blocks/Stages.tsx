import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Row = { title: string; text: string; image: Media; focus?: string; links: Action[] }

/** The way of an order through the workshop, in its real sequence. */
export const Stages: React.FC<SectionProps & { rows: Row[]; note?: string }> = ({ rows, note, ...section }) => (
  <Section {...section}>
    <ol className="stages">
      {rows.map((r) => (
        <li key={r.title}>
          <Picture focus={r.focus} media={r.image} />
          <h3>{joined(r.title)}</h3>
          <div>
            <p>
              <Md>{r.text}</Md>
            </p>
            <ul className="links">
              {r.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
    {note && <p className="note">{note}</p>}
  </Section>
)
