import React from 'react'
import { A, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Row = { title: string; id?: string; text: string[]; image?: Media; focus?: string; link?: Action }

/** What can be ordered, one row each: photo, name, details and the page with the works. */
export const Services: React.FC<SectionProps & { rows: Row[] }> = ({ rows, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {rows.map((r) => (
        <li id={r.id} key={r.title}>
          {r.image && <Picture focus={r.focus} media={r.image} sizes="(min-width: 48rem) 16rem, 100vw" />}
          <h2>{joined(r.title)}</h2>
          <div>
            <Paragraphs text={r.text} />
            {r.link && (
              <p>
                <A href={r.link.href}>{r.link.label}</A>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
