import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Documents to open: name, what is inside, size. */
export const Files: React.FC<SectionProps & { items: { label: string; href: string; about?: string; size?: string }[]; note?: string }> = ({ items, note, ...head }) => (
  <Section {...head} beside>
    <div className="stack-s">
      <ul className="files">
        {items.map((f) => (
          <li key={f.href}>
            <a href={f.href}>
              <strong>{joined(f.label)}</strong>
              {f.about && <span>{joined(f.about)}</span>}
              <span className="size">PDF{f.size && `, ${f.size}`.replace(' ', '\u00a0')}</span>
            </a>
          </li>
        ))}
      </ul>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </div>
  </Section>
)
