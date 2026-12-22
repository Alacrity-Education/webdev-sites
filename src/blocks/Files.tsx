import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Catalogues: cover, what it is, size of the file. */
export const Files: React.FC<SectionProps & { items: { title: string; text: string; image?: Media; href: string; button: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="files">
      {items.map((f) => (
        <li key={f.href}>
          {f.image ? <Picture media={f.image} /> : <span aria-hidden="true" className="file-blank">PDF</span>}
          <div>
            <h3>{joined(f.title)}</h3>
            <p>{joined(f.text)}</p>
            <p className="actions">
              <A className="btn btn-line" href={f.href}>
                {f.button}
                <span className="sr">: {f.title}</span>
              </A>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
