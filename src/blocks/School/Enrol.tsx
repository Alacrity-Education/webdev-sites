import React from 'react'

import { Actions, Rows, Section, SmartLink, Todo, type Action } from './shared'

type Row = { label: string; value: string; note?: string }

/** What the last enrolment notice says and what it costs. Home page. */
export const EnrolStatus: React.FC<{
  title: string
  status: string
  paragraphs: string[]
  rows: Row[]
  note?: string
  links?: Action[]
}> = ({ title, status, paragraphs, rows, note, links }) => (
  <Section tone="sky">
    <div className="split">
      <div>
        <h2>{title}</h2>
        <p className="status">{status}</p>
        {paragraphs.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
        <Actions links={links} />
      </div>
      <div>
        <Rows rows={rows} />
        {note && <p className="meta after-rows">{note}</p>}
      </div>
    </div>
  </Section>
)

/** The enrolment file: a numbered list, because the school asks for all of it. */
export const Papers: React.FC<{
  id?: string
  title: string
  text?: string
  items: { text: string; note?: string }[]
  note?: string
  todo?: string
}> = ({ id, title, text, items, note, todo }) => (
  <Section id={id} title={title} text={text}>
    <ol className="papers">
      {items.map((i) => (
        <li key={i.text}>
          {i.text}
          {i.note && <small>{i.note}</small>}
        </li>
      ))}
    </ol>
    {note && <p className="meta after-rows">{note}</p>}
    {todo && <Todo>{todo}</Todo>}
  </Section>
)

export const Fees: React.FC<{
  id?: string
  title: string
  text?: string
  rows: Row[]
  paragraphs?: string[]
  todo?: string
  links?: Action[]
}> = ({ id, title, text, rows, paragraphs, todo, links }) => (
  <Section id={id} title={title} text={text} tone="sky">
    <Rows rows={rows} />
    {paragraphs && (
      <div className="prose-text after-rows">
        {paragraphs.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
      </div>
    )}
    {todo && <Todo>{todo}</Todo>}
    <Actions links={links} />
  </Section>
)

/** Official files, each with what it is and how old it is. */
export const Documents: React.FC<{
  id?: string
  title: string
  text?: string
  files: { label: string; href: string; note: string }[]
  todo?: string
}> = ({ id, title, text, files, todo }) => (
  <Section id={id} title={title} text={text}>
    <ul className="files">
      {files.map((f) => (
        <li key={f.href}>
          <SmartLink label={f.label} href={f.href} />
          <small>{f.note}</small>
        </li>
      ))}
    </ul>
    {todo && <Todo>{todo}</Todo>}
  </Section>
)
