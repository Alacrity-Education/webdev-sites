import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = string | { name: string; text?: string; items?: string[] }

/** Rows of text, each with an optional name and list. */
export const Points: React.FC<SectionProps & { items: Item[]; photo?: Photo; note?: string; actions?: Action[] }> = ({ items, photo, note, actions, ...head }) => (
  <Section {...head} aside={photo && <Captioned photo={photo} />} beside>
    <div className="stack-s">
      <ul className="points">
        {items.map((i) =>
          typeof i === 'string' ? (
            <li key={i}>
              <Md>{i}</Md>
            </li>
          ) : (
            <li key={i.name}>
              <h3>{joined(i.name)}</h3>
              {i.text && (
                <p>
                  <Md>{i.text}</Md>
                </p>
              )}
              {i.items && <ul>{i.items.map((x) => <li key={x}>{joined(x)}</li>)}</ul>}
            </li>
          ),
        )}
      </ul>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </div>
  </Section>
)
