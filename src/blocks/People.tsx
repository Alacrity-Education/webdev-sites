import React from 'react'
import { Picture } from '@/components/Picture'
import type { Lang, Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const People: React.FC<SectionProps & { people: { name: string; role: string; photo: Media }[]; lang: Lang }> = ({ people, lang, ...section }) => (
  <Section {...section}>
    <ul className="people">
      {people.map((p) => (
        <li key={p.name}>
          <div className="portrait">
            <Picture lang={lang} media={p.photo} />
          </div>
          <strong>{p.name}</strong>
          <span>{p.role}</span>
        </li>
      ))}
    </ul>
  </Section>
)
