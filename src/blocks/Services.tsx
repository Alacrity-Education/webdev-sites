import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Service = { name: string; id?: string; text?: string[]; list?: string[] }
type Props = SectionProps & { items: Service[]; note?: string; actions?: Action[] }

/** The company's three fields of work, numbered as in its own list, in the ring of its emblem. */
export const Services: React.FC<Props> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ol className="services">
      {items.map((s) => (
        <li id={s.id} key={s.name}>
          <h3>{joined(s.name)}</h3>
          <div className="prose">
            <Paragraphs text={s.text} />
            {s.list && (
              <ul className="dashes">
                {s.list.map((t) => (
                  <li key={t}>{joined(t)}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
