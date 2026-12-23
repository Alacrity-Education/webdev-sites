import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Technical data as published by the company. Up to three short columns, so it fits on a phone. */
export const Table: React.FC<SectionProps & { caption: string; head: string[]; rows: string[][]; after?: string[] }> = ({ caption, head, rows, after, ...section }) => (
  <Section {...section}>
    <table className="data">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>))}
          </tr>
        ))}
      </tbody>
    </table>
    {after && (
      <div className="prose">
        <Paragraphs text={after} />
      </div>
    )}
  </Section>
)
