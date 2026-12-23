import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { id: string; title: string; text: string[]; list?: string[]; after?: string[]; todo?: string; photos?: Media[]; actions?: Action[] }

/** Heading on the left, text on the right, one under the other. The menu links to each `id`. */
export const Sections: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    {items.map((s) => (
      <article className="topic" id={s.id} key={s.id}>
        <h2>{joined(s.title)}</h2>
        <div className="prose">
          <Paragraphs text={s.text} />
          {s.list && (
            <ul className="bullets">
              {s.list.map((l) => (
                <li key={l}>
                  <Md>{l}</Md>
                </li>
              ))}
            </ul>
          )}
          <Paragraphs text={s.after} />
          {s.todo && <p className="todo">{s.todo}</p>}
          <Buttons actions={s.actions} />
        </div>
        {s.photos && (
          <ul className="photos">
            {s.photos.map((p) => (
              <li key={p.id}>
                <Picture media={p} />
              </li>
            ))}
          </ul>
        )}
      </article>
    ))}
  </Section>
)
