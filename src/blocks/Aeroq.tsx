import React from 'react'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Service = { name: string; href: string; text: string; facts: { label: string; value: string }[] }

/** The services as rows of a register, with the accreditation each one stands on. */
export const Services: React.FC<SectionProps & { groups: { name: string; items: Service[] }[]; note?: string }> = ({ groups, note, ...section }) => (
  <Section {...section}>
    <div>
      {groups.map((g) => (
        <div className="services" key={g.name}>
          <h3 className="services-group">{joined(g.name)}</h3>
          <ul>
            {g.items.map((s) => (
              <li key={s.name}>
                <div>
                  <h4>
                    <A href={s.href}>{joined(s.name)}</A>
                  </h4>
                  <p>{joined(s.text)}</p>
                </div>
                <dl>
                  {s.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{joined(f.value)}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </div>
  </Section>
)

/** The three years of a certificate, on one line. */
export const Cycle: React.FC<SectionProps & { items: { when: string; name: string; text: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ol className="cycle">
      {items.map((s) => (
        <li key={s.when}>
          <span className="cycle-when">{joined(s.when)}</span>
          <h3>{joined(s.name)}</h3>
          <p>{joined(s.text)}</p>
        </li>
      ))}
    </ol>
    <Buttons actions={actions} />
  </Section>
)

type Register = { name: string; what: string; valid: string; withdrawn: string }

/** Lists of certificates: in force and withdrawn, one row for each standard. */
export const Registers: React.FC<SectionProps & { items: Register[]; labels: { valid: string; withdrawn: string }; note?: string; actions?: Action[] }> = ({ items, labels, note, actions, ...section }) => (
  <Section {...section}>
    <div>
      <ul className="registers">
        {items.map((r) => (
          <li key={r.name}>
            <h3>{joined(r.name)}</h3>
            <p>{joined(r.what)}</p>
            <a className="reg-valid" href={r.valid}>
              {labels.valid}
              <span className="sr">, {r.name}</span> <small>PDF</small>
            </a>
            <a href={r.withdrawn}>
              {labels.withdrawn}
              <span className="sr">, {r.name}</span> <small>PDF</small>
            </a>
          </li>
        ))}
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

type Course = { id: string; name: string; days: { name: string; items: string[] }[] }

/** Courses with their programme, day by day. */
export const Courses: React.FC<SectionProps & { items: Course[] }> = ({ items, ...section }) => (
  <Section {...section}>
    {items.map((c) => (
      <div className="course" id={c.id} key={c.id}>
        <h3>{joined(c.name)}</h3>
        <ol>
          {c.days.map((d) => (
            <li key={d.name}>
              <h4>{d.name}</h4>
              <ul className="bullets">
                {d.items.map((x) => (
                  <li key={x}>{joined(x)}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    ))}
  </Section>
)

/** How to reach the company, at the end of the pages that lead to a request. */
export const Contact: React.FC<SectionProps & { text: string[]; items: { label: string; value: string }[]; actions?: Action[] }> = ({ id, title, text, items, actions }) => (
  <section className="band contact dark" id={id}>
    <div className="wrap">
      <div className="prose">
        <h2>{joined(title!)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <dl>
        {items.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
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
    </div>
  </section>
)
