import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Missing, Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps & { actions?: Action[] }> = ({ actions, ...section }) => (
  <Section {...section}>
    <Buttons actions={actions} />
  </Section>
)

/** Text on one side, a list on the other. */
export const Split: React.FC<SectionProps & { items: string[]; actions?: Action[] }> = ({ items, actions, id, title, text, tone }) => (
  <Section id={id} tone={tone}>
    <div className="split">
      <div className="stack">
        {title && <h2>{title}</h2>}
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <Rows items={items} one />
    </div>
  </Section>
)

const Rows: React.FC<{ items: string[]; one?: boolean }> = ({ items, one }) => (
  <ul className={one ? 'rows rows-one' : 'rows'}>
    {items.map((i) => (
      <li key={i}>
        <span>
          <Md>{i}</Md>
        </span>
      </li>
    ))}
  </ul>
)

/** One or more lists, each with an optional small heading. `one`: a single column, for steps read in order. */
export const Lists: React.FC<SectionProps & { lists: { title?: string; items: string[] }[]; one?: boolean }> = ({ lists, one, ...section }) => (
  <Section {...section}>
    {lists.map((l) => (
      <div className="list-group" key={l.title ?? ''}>
        {l.title && <h3>{l.title}</h3>}
        <Rows items={l.items} one={one} />
      </div>
    ))}
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{i.label}</dt>
          <dd>
            <Md>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
    {actions && (
      <div className="after">
        <Buttons actions={actions} />
      </div>
    )}
  </Section>
)

/** Photos at their own size: the published ones are small. */
export const Photos: React.FC<SectionProps & { items: { image: Media; caption: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="photos">
      {items.map((p) => (
        <li key={p.image.id}>
          <figure>
            <Picture className="photo" media={p.image} />
            <figcaption>{p.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)

export const Placeholder: React.FC<SectionProps & { missing: string }> = ({ missing, ...section }) => (
  <Section {...section}>
    <Missing>
      <Md>{missing}</Md>
    </Missing>
  </Section>
)
