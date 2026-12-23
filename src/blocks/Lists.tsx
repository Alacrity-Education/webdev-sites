import React from 'react'
import { joined, Md } from '@/components/Md'
import { T } from '@/i18n'
import { Section, type SectionProps } from './Section'

/** One or more titled lists side by side. */
export const Lists: React.FC<SectionProps & { lists: { title?: string; items: string[] }[] }> = ({ lists, ...section }) => (
  <Section {...section}>
    <div className={lists.length > 1 ? 'lists' : 'lists one'}>
      {lists.map((l, i) => (
        <div key={i}>
          {l.title && <h3>{joined(l.title)}</h3>}
          <ul className="nodes">
            {l.items.map((t) => (
              <li key={t}>
                <Md lang={section.lang}>{t}</Md>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

/** Pairs of a name (or a year) and its text. */
export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{joined(i.label)}</dt>
          <dd>
            <Md lang={section.lang}>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

/** What happens, in order: nodes joined by a rod, as in the logo. */
export const Steps: React.FC<SectionProps & { steps: { title: string; text: string }[] }> = ({ steps, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {steps.map((s) => (
        <li key={s.title}>
          <h3>{joined(s.title)}</h3>
          <p>
            <Md lang={section.lang}>{s.text}</Md>
          </p>
        </li>
      ))}
    </ol>
  </Section>
)

/** The services, each a row that leads to its page. */
export const Services: React.FC<SectionProps & { items: { title: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((s) => (
        <li key={s.href}>
          <h3>
            <a href={s.href}>{joined(s.title)}</a>
          </h3>
          <p>{joined(s.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Official documents: what each is, its date, and the file on the firm's site. */
export const Documents: React.FC<SectionProps & { items: { title: string; text: string[]; href?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="documents">
      {items.map((d) => (
        <li key={d.title}>
          <h3>{joined(d.title)}</h3>
          <div className="stack">
            {d.text.map((t) => (
              <p key={t}>
                <Md lang={section.lang}>{t}</Md>
              </p>
            ))}
            {d.href && (
              <p>
                <Md lang={section.lang}>{`[${T[section.lang].pdf}](${d.href})`}</Md>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** Parameters and their methods, as in the annex of a registration. */
export const Methods: React.FC<SectionProps & { rows: [string, string[]][] }> = ({ rows, ...section }) => {
  const t = T[section.lang]
  return (
    <Section {...section}>
      <table className="methods">
        <thead>
          <tr>
            <th scope="col">{t.parameter}</th>
            <th scope="col">{t.method}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, methods]) => (
            <tr key={name}>
              <th scope="row">{joined(name)}</th>
              <td>
                {methods.map((m, i) => (
                  <React.Fragment key={m}>
                    {i > 0 && '; '}
                    <span className="nowrap">{m}</span>
                  </React.Fragment>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
}
