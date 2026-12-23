import React from 'react'
import { Photo, PhotoRow } from '@/components/Photo'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

const Paragraphs: React.FC<{ text: string[] }> = ({ text }) =>
  text.map((p) => <p key={p}>{p}</p>)

export const History: React.FC<SectionProps & { items: { year: string; text: string }[] }> = ({
  items,
  text,
  ...section
}) => (
  <Section {...section}>
    <div className="history">
      <ol>
        {items.map((i) => (
          <li key={i.year}>
            <strong>{i.year}</strong>
            <span>{i.text}</span>
          </li>
        ))}
      </ol>
      <div className="stack">
        <Paragraphs text={text!} />
      </div>
    </div>
  </Section>
)

type Field = { id: string; title: string; text: string[]; photos: Media[] }

export const Fields: React.FC<SectionProps & { items: Field[] }> = ({ items, ...section }) => (
  <Section {...section} className="pale">
    <div className="fields">
      {items.map((i) => (
        <article id={i.id} key={i.id}>
          <div className="stack">
            <h3>{i.title}</h3>
            <Paragraphs text={i.text} />
          </div>
          <PhotoRow lang={section.lang} photos={i.photos} />
        </article>
      ))}
    </div>
  </Section>
)

type Row = { title: string; note?: string; text: string[] }

/** A group of works: photos, then one row for each. */
export const Refs: React.FC<SectionProps & { photos?: Media[]; rows: Row[] }> = ({
  photos,
  rows,
  ...section
}) => (
  <Section {...section} className="refs">
    {photos && <PhotoRow lang={section.lang} photos={photos} />}
    <div className="rows">
      {rows.map((r) => (
        <div key={r.title}>
          <div>
            <h3>{r.title}</h3>
            {r.note && <p className="note">{r.note}</p>}
          </div>
          <div className="stack">
            <Paragraphs text={r.text} />
          </div>
        </div>
      ))}
    </div>
  </Section>
)

type Sector = { count: number; label: string }

/** The Olt as the staircase it is: one step for each power plant, going downstream. */
export const Olt: React.FC<
  Omit<SectionProps, 'text'> & {
    text: string[]
    photo: Media
    label: string
    unit: string
    groups: Sector[]
  }
> = ({ text, photo, label, unit, groups, ...section }) => {
  const total = groups.reduce((n, g) => n + g.count, 0)
  const STEP = 40
  const DROP = 7
  let n = 0
  return (
    <Section {...section} className="pale olt">
      <div className="split">
        <Photo lang={section.lang} media={photo} />
        <div className="stack">
          <Paragraphs text={text} />
        </div>
      </div>
      <figure className="stairs">
        <figcaption>{label}</figcaption>
        <svg
          aria-hidden="true"
          preserveAspectRatio="none"
          viewBox={`0 0 ${total * STEP} ${(total + 3) * DROP}`}
        >
          {groups.map((g, s) => (
            <g data-sector={s} key={g.label}>
              {Array.from({ length: g.count }, () => {
                const i = n++
                return (
                  <React.Fragment key={i}>
                    <rect height={300} width={STEP + 0.5} x={i * STEP} y={i * DROP} />
                    <rect className="gate" height={DROP * 2.2} width={5} x={(i + 1) * STEP - 5} y={i * DROP} />
                  </React.Fragment>
                )
              })}
            </g>
          ))}
        </svg>
        <ul style={{ gridTemplateColumns: groups.map((g) => `${g.count}fr`).join(' ') }}>
          {groups.map((g) => (
            <li key={g.label}>
              <strong>
                {g.count} <span>{unit}</span>
              </strong>{' '}
              {g.label}
            </li>
          ))}
        </ul>
      </figure>
    </Section>
  )
}

export const Exports: React.FC<SectionProps & { rows: [string, string][] }> = ({
  rows,
  ...section
}) => (
  <Section {...section} className="exports">
    <dl>
      {rows.map(([country, places]) => (
        <div key={country}>
          <dt>{country}</dt>
          <dd>{places}</dd>
        </div>
      ))}
    </dl>
  </Section>
)
