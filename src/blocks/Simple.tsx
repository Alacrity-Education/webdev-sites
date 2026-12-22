import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Specs } from './Products'
import { Section, type SectionProps } from './Section'

type Spec = { label: string; text: string }

export const Split: React.FC<
  SectionProps & { facts?: Spec[]; image: Media; actions?: Action[]; source?: string }
> = ({ id, tone, title, text, facts, image, actions, source }) => (
  <Section id={id} tone={tone}>
    <div className="split">
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        {facts && <Specs items={facts} />}
        <Buttons actions={actions} />
        {source && <p className="source">{joined(source)}</p>}
      </div>
      <Picture className="split-image" media={image} />
    </div>
  </Section>
)

export const Facts: React.FC<SectionProps & { items: Spec[]; source?: string }> = ({
  items,
  source,
  ...section
}) => (
  <Section {...section}>
    <Specs items={items} />
    {source && <p className="source">{joined(source)}</p>}
  </Section>
)

/** Short texts side by side. */
export const Columns: React.FC<
  SectionProps & { items: { title: string; text?: string; image?: Media }[]; actions?: Action[]; source?: string }
> = ({ items, actions, source, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="columns">
        {items.map((i) => (
          <li key={i.title}>
            {i.image && <Picture media={i.image} />}
            <H>{i.title}</H>
            {i.text && (
              <p>
                <Md>{i.text}</Md>
              </p>
            )}
          </li>
        ))}
      </ul>
      {source && <p className="source">{joined(source)}</p>}
      <Buttons actions={actions} />
    </Section>
  )
}

/** Technical data. On a phone each row becomes a small list with the column names. */
export const Table: React.FC<
  SectionProps & { caption: string; head: string[]; rows: string[][]; source?: string }
> = ({ caption, head, rows, source, ...section }) => (
  <Section {...section}>
    <table className="data">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.join()}>
            {r.map((c, i) =>
              i ? (
                <td data-label={head[i]} key={i}>
                  {joined(c)}
                </td>
              ) : (
                <th key={i} scope="row">
                  {c}
                </th>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
    {source && <p className="source">{joined(source)}</p>}
  </Section>
)

/** Something the company still has to supply. */
export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <div className="wrap placeholder-wrap">
    <p className="placeholder">
      <strong>De completat:</strong> {joined(text)}
    </p>
  </div>
)
