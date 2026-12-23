import React from 'react'
import { A, Md } from '@/components/Md'
import type { Lang } from '@/i18n'
import { Section, type SectionProps } from './Section'

type Items<I> = SectionProps & { items: I[] }

export const Points: React.FC<{ items: string[]; lang: Lang }> = ({ items, lang }) => (
  <ul className="points">
    {items.map((i) => (
      <li key={i}>
        <Md lang={lang}>{i}</Md>
      </li>
    ))}
  </ul>
)

/** One list, or several with a small heading each. */
export const List: React.FC<SectionProps & { items?: string[]; groups?: { label: string; items: string[] }[] }> = ({ items, groups, ...section }) => (
  <Section {...section}>
    {items && <Points items={items} lang={section.lang} />}
    {groups && (
      <div className="groups">
        {groups.map((g) => (
          <div key={g.label}>
            <h3>{g.label}</h3>
            <Points items={g.items} lang={section.lang} />
          </div>
        ))}
      </div>
    )}
  </Section>
)

type Link = { label: string; href: string; text?: string }

/** Front page: what a client comes for on the left, the service that answers it on the right. */
export const Rows: React.FC<Items<Link & { need: string }>> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="rows">
      {items.map((i) => (
        <li key={i.need}>
          <h3>{i.need}</h3>
          <div>
            <A href={i.href} lang={section.lang}>
              {i.label}
            </A>
            <p>{i.text}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

export const Tiles: React.FC<Items<Link>> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="tiles">
      {items.map((i) => (
        <li key={i.label}>
          <h3>
            <A href={i.href} lang={section.lang}>
              {i.label}
            </A>
          </h3>
          {i.text && (
            <p>
              <Md lang={section.lang}>{i.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ul>
  </Section>
)

/** Documents to open, each with its date or number where it has one. */
export const DocList: React.FC<{ items: Link[]; lang: Lang }> = ({ items, lang }) => (
  <ul className="docs">
    {items.map((i) => (
      <li key={i.label + i.href}>
        <A href={i.href} lang={lang}>
          {i.label}
        </A>
        {i.text && <span>{i.text}</span>}
      </li>
    ))}
  </ul>
)

export const Docs: React.FC<SectionProps & { items?: Link[]; groups?: { label: string; items: Link[] }[] }> = ({ items, groups, ...section }) => (
  <Section {...section}>
    {items && <DocList items={items} lang={section.lang} />}
    {groups && (
      <div className="groups">
        {groups.map((g) => (
          <div key={g.label}>
            <h3>{g.label}</h3>
            <DocList items={g.items} lang={section.lang} />
          </div>
        ))}
      </div>
    )}
  </Section>
)

export const Facts: React.FC<Items<[string, string]>> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>
            <Md lang={section.lang}>{value}</Md>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

/** On phones every row becomes a small list, with the column names in front of the values. */
export const Table: React.FC<SectionProps & { head: string[]; rows: string[][]; note?: string }> = ({ head, rows, note, ...section }) => (
  <Section {...section}>
    <table>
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
                  <Md lang={section.lang}>{c}</Md>
                </td>
              ) : (
                <th key={i} scope="row">
                  <Md lang={section.lang}>{c}</Md>
                </th>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
    {note && (
      <p className="source">
        <Md lang={section.lang}>{note}</Md>
      </p>
    )}
  </Section>
)

/** Steps of a process, or the months of a yearly calendar. */
export const Steps: React.FC<Items<{ when?: string; label: string }>> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className={items[0]?.when ? 'months' : 'steps'}>
      {items.map((i) => (
        <li key={i.label}>
          {i.when && <b>{i.when}</b>}
          <span>
            <Md lang={section.lang}>{i.label}</Md>
          </span>
        </li>
      ))}
    </ol>
  </Section>
)

type Programme = { label: string; items: { title: string; years: string; href?: string }[] }

/** National projects: one block that opens for each programme. */
export const Programmes: React.FC<Items<Programme>> = ({ items, ...section }) => (
  <Section {...section}>
    <div>
      {items.map((p) => (
        <details key={p.label} open={p === items[0]}>
          <summary>
            {p.label} <span>({p.items.length})</span>
          </summary>
          <ul className="docs">
            {p.items.map((i) => (
              <li key={i.title}>
                {i.href ? (
                  <A href={i.href} lang={section.lang}>
                    {i.title}
                  </A>
                ) : (
                  <b>{i.title}</b>
                )}
                <span>{i.years}</span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  </Section>
)
