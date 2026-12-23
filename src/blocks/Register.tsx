import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; href: string; size: string; role: string; missing?: string; image: Media }

/** Every work on one line: what it is, how large, and what the company did there. Stacked on phones. */
export const Register: React.FC<SectionProps & { items: Item[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="register">
      {items.map((i) => (
        <li key={i.href}>
          <Picture media={{ ...i.image, alt: '' }} />
          <div className="register-name">
            <h3>
              <A href={i.href}>{i.title}</A>
            </h3>
            <p>{i.text}</p>
          </div>
          <p className="register-size">
            {i.size.split('\n').map((l) => (
              <span key={l}>{joined(l)}</span>
            ))}
          </p>
          <p className="register-role">{i.missing ? <span className="missing">{joined(i.missing)}</span> : i.role}</p>
        </li>
      ))}
    </ul>
    {note && <p className="note">{joined(note)}</p>}
  </Section>
)
