import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

type Person = { name: string; text: string[]; portrait: Media; work: Media }

/** The artists as the workshop presents them: portrait, studies and one work. The portraits are small files, so they stay small. */
export const Team: React.FC<{ people: Person[] }> = ({ people }) => (
  <section className="band">
    <ul className="wrap team">
      {people.map((p) => (
        <li key={p.name}>
          <Picture className="work" media={p.work} />
          <div className="person">
            <Picture media={p.portrait} />
            <h2>{joined(p.name)}</h2>
          </div>
          <Paragraphs text={p.text} />
        </li>
      ))}
    </ul>
  </section>
)
