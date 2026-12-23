import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

const Note: React.FC<{ children?: string }> = ({ children }) =>
  children ? (
    <p className="note">
      <Md>{children}</Md>
    </p>
  ) : null

type Tail = { note?: string; actions?: Action[] }

export const Prose: React.FC<SectionProps & { text: string[]; actions?: Action[] }> = ({ text, actions, ...section }) => (
  <Section {...section} beside>
    <div className="prose">
      <Paragraphs text={text} />
      <Buttons actions={actions} />
    </div>
  </Section>
)

/** Text beside a photo of the company. */
export const Photo: React.FC<SectionProps & { text: string[]; photo: Media; caption: string; actions?: Action[]; wide?: boolean }> = ({ title, text, photo, caption, actions, wide, ...section }) => (
  <Section {...section}>
    <div className={wide ? 'photo-row photo-wide' : 'photo-row'}>
      <figure>
        <img alt={photo.alt} height={photo.height} loading="lazy" src={photo.url} width={photo.width} />
        <figcaption>{joined(caption)}</figcaption>
      </figure>
      <div className="prose">
        <h2>{joined(title!)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

export const Bullets: React.FC<SectionProps & Tail & { items: string[]; columns?: boolean }> = ({ items, columns, note, actions, ...section }) => (
  <Section {...section} beside={!columns}>
    <div>
      <ul className={columns ? 'bullets bullets-columns' : 'bullets'}>
        {items.map((x) => (
          <li key={x}>
            <Md>{x}</Md>
          </li>
        ))}
      </ul>
      <Note>{note}</Note>
      <Buttons actions={actions} />
    </div>
  </Section>
)

/** Labels and values. A value with several lines (\n) shows one per line. */
export const Facts: React.FC<SectionProps & Tail & { items: { label: string; value: string }[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section} beside>
    <div>
      <dl className="facts">
        {items.map((f) => (
          <div key={f.label}>
            <dt>{joined(f.label)}</dt>
            <dd>
              {f.value.split('\n').map((line) => (
                <span key={line}>
                  <Md>{line}</Md>
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <Note>{note}</Note>
      <Buttons actions={actions} />
    </div>
  </Section>
)

/** A real sequence: numbered stages. */
export const Steps: React.FC<SectionProps & Tail & { items: { name: string; text?: string }[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section} beside>
    <div>
      <ol className="steps">
        {items.map((s) => (
          <li key={s.name}>
            <h3>{joined(s.name)}</h3>
            {s.text && (
              <p>
                <Md>{s.text}</Md>
              </p>
            )}
          </li>
        ))}
      </ol>
      <Note>{note}</Note>
      <Buttons actions={actions} />
    </div>
  </Section>
)

/** Rows and columns; on phones every row becomes a block with its labels. */
export const Table: React.FC<SectionProps & Tail & { columns: string[]; rows: string[][]; widths?: string }> = ({ columns, rows, widths, note, actions, ...section }) => (
  <Section {...section}>
    <div>
      <table className={`table${widths ? ` table-${widths}` : ''}`}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col">
                {joined(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((cell, i) =>
                i ? (
                  <td data-label={columns[i]} key={columns[i]}>
                    <Md>{cell}</Md>
                  </td>
                ) : (
                  <th key={columns[i]} scope="row">
                    <Md>{cell}</Md>
                  </th>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <Note>{note}</Note>
      <Buttons actions={actions} />
    </div>
  </Section>
)

type Doc = { name: string; href: string; type?: string; date?: string }

/** Documents, one per line: title, date or edition, file type. */
export const Docs: React.FC<SectionProps & Tail & { items: Doc[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section} beside>
    <div>
      <ul className="docs">
        {items.map((d) => (
          <li key={d.href}>
            <a href={d.href}>{joined(d.name)}</a>
            <span className="doc-meta">{joined([d.type ?? 'PDF', d.date].filter(Boolean).join(', '))}</span>
          </li>
        ))}
      </ul>
      <Note>{note}</Note>
      <Buttons actions={actions} />
    </div>
  </Section>
)

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ id?: string; title: string; text: string }> = ({ id, title, text }) => (
  <div className="wrap placeholder-wrap" id={id}>
    <aside className="placeholder">
      <h2>{title}</h2>
      <p>
        <strong>De completat:</strong> <Md>{text}</Md>
      </p>
    </aside>
  </div>
)
