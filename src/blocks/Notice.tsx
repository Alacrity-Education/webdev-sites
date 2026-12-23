import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** An official notice, word for word as the company published it (in Romanian). `folded`: opened with a click. */
export const Notice: React.FC<SectionProps & { heading?: string; paragraphs: (string | string[])[]; folded?: string }> = ({ heading, paragraphs, folded, ...section }) => {
  const body = (
    <div className="notice" lang="ro">
      {heading && <h3>{heading}</h3>}
      {paragraphs.map((p, i) =>
        Array.isArray(p) ? (
          <ul key={i}>
            {p.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>{p}</p>
        ),
      )}
    </div>
  )
  return (
    <Section {...section}>
      {folded ? (
        <details>
          <summary>{joined(folded)}</summary>
          {body}
        </details>
      ) : (
        body
      )}
    </Section>
  )
}
