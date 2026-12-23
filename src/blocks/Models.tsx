import React from 'react'
import { joined, Md } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import type { Model, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** One group of a catalogue page: a photo and the models, each linked to its data sheet. */
export const Models: React.FC<SectionProps & { photo?: Photo; items: Model[]; note?: string }> = ({ photo, items, note, ...head }) => (
  <Section {...head} aside={photo && <Captioned photo={photo} />} beside>
    <div className="stack-s">
      <ul className="models">
        {items.map((m, i) => (
          <li key={m.name + i}>
            {m.href ? (
              <a href={m.href}>
                {m.name}
                <span className="pdf">PDF</span>
              </a>
            ) : (
              <strong>{m.name}</strong>
            )}
            {m.note && <span className="model-note">{joined(m.note)}</span>}
            {m.files && (
              <span className="model-files">
                {m.files.map((f) => (
                  <a href={f.href} key={f.href}>
                    <span className="sr">{m.name}: </span>
                    {f.label}
                    <span className="pdf">PDF</span>
                  </a>
                ))}
              </span>
            )}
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
