import React from 'react'

import { Actions, Rows, Section, SmartLink, Todo, type Action } from './shared'

type Row = { when: string; what: string; note?: string }
type Step = { title: string; text: string }

const StepList: React.FC<{ steps: Step[] }> = ({ steps }) => (
  <ol className="cards cards-four steps">
    {steps.map((s) => (
      <li key={s.title} className="card">
        <div className="card-text">
          <h3 className="card-title">{s.title}</h3>
          <p>{s.text}</p>
        </div>
      </li>
    ))}
  </ol>
)

/** Whether enrolment is open, what it costs and how it goes. Used on the home page. */
export const EnrolStatus: React.FC<{
  title: string
  status: string
  text: string
  facts: { value: string; label: string }[]
  steps: Step[]
  links?: Action[]
}> = ({ title, status, text, facts, steps, links }) => (
  <Section title={title} tone="mist">
    <div className="prose-text">
      <p className="status">{status}</p>
      <p>{text}</p>
      <ul className="ticks">
        {facts.map((f) => (
          <li key={f.label}>
            <strong>{f.value}</strong> {f.label}
          </li>
        ))}
      </ul>
    </div>
    <StepList steps={steps} />
    <Actions links={links} />
  </Section>
)

export const Steps: React.FC<{ id?: string; title: string; steps: Step[] }> = ({
  id,
  title,
  steps,
}) => (
  <Section id={id} title={title}>
    <StepList steps={steps} />
  </Section>
)

export const Calendar: React.FC<{
  id?: string
  title: string
  status: string
  rows: Row[]
  todo?: string
}> = ({ id, title, status, rows, todo }) => (
  <Section id={id} title={title} tone="mist">
    <p className="status">{status}</p>
    <Rows rows={rows.map((r) => ({ label: r.what, value: r.when, valueNote: r.note }))} />
    {todo && <Todo>{todo}</Todo>}
  </Section>
)

export const Fees: React.FC<{
  id?: string
  title: string
  text?: string
  rows: Row[]
  links?: Action[]
}> = ({ id, title, text, rows, links }) => (
  <Section id={id} title={title} text={text} tone="mist">
    <Rows rows={rows.map((r) => ({ label: r.what, note: r.note, value: r.when }))} />
    <Actions links={links} />
  </Section>
)

export const Papers: React.FC<{
  id?: string
  title: string
  groups: { title: string; items: string[]; note?: string }[]
  files: (Action & { note?: string })[]
  filesTitle: string
}> = ({ id, title, groups, files, filesTitle }) => (
  <Section id={id} title={title}>
    <div className="cards">
      {groups.map((g) => (
        <div key={g.title} className="card">
          <div className="card-text">
            <h3 className="card-title">{g.title}</h3>
            <ul className="ticks">
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            {g.note && <p className="meta">{g.note}</p>}
          </div>
        </div>
      ))}
      <div className="card">
        <div className="card-text">
          <h3 className="card-title">{filesTitle}</h3>
          <ul className="ticks">
            {files.map((f) => (
              <li key={f.href}>
                <SmartLink label={f.label} href={f.href} />
                {f.note && <span className="meta">{f.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </Section>
)
