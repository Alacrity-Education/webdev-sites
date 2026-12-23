import React from 'react'
import type { Doc } from '@/types'
import { A, joined } from './Md'

/** Documents, films and pages, one per line, with their date and size. */
export const Docs: React.FC<{ docs: Doc[] }> = ({ docs }) => (
  <ul className="docs">
    {docs.map((d) => (
      <li key={d.href + d.label}>
        <A href={d.href}>{joined(d.label)}</A>
        {d.meta && <span>{joined(d.meta)}</span>}
        {d.text && <p>{joined(d.text)}</p>}
      </li>
    ))}
  </ul>
)
