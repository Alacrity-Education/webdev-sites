import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Row = { date: string; iso: string; title: string; text: string }

/** Recent works with their dates, newest first. */
export const News: React.FC<SectionProps & { rows: Row[]; actions?: Action[] }> = ({ rows, actions, ...section }) => (
  <Section {...section}>
    <ol className="news">
      {rows.map((r) => (
        <li key={r.title}>
          <time dateTime={r.iso}>{joined(r.date)}</time>
          <div>
            <h3>{joined(r.title)}</h3>
            <p>{joined(r.text)}</p>
          </div>
        </li>
      ))}
    </ol>
    <Buttons actions={actions} quiet />
  </Section>
)
