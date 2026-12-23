import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Entry = { title: string; id: string; text?: string; list?: string[]; photo?: Photo }

/** Products or services, one row each, in the company's order: name, details, and a photo where there is one. */
export const Entries: React.FC<SectionProps & { rows: Entry[] }> = ({ rows, ...section }) => (
  <Section {...section}>
    <ul className="entries">
      {rows.map((r) => (
        <li id={r.id} key={r.id}>
          <h2>{joined(r.title)}</h2>
          {(r.list || r.text) && (
            <div>
              {r.list && (
                <ul className="bullets">
                  {r.list.map((l) => (
                    <li key={l}>{joined(l)}</li>
                  ))}
                </ul>
              )}
              {r.text && (
                <p>
                  <Md>{r.text}</Md>
                </p>
              )}
            </div>
          )}
          {r.photo && (
            <figure>
              <Picture focus={r.photo.focus} media={r.photo.image} />
              {r.photo.caption && <figcaption>{joined(r.photo.caption)}</figcaption>}
            </figure>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
