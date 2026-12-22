import React from 'react'
import { getBasalt } from '@/data/site'
import type { Action } from '@/types'

/** A few mean values on the front page, read from the same file as the full table. */
export const Figures = async ({ title, text, keys, note, link, documents }: { title: string; text: string; keys: string[]; note: string; link: Action; documents: { title: string; text: string; link: Action } }) => {
  const { rows } = await getBasalt()
  return (
    <section className="band tint">
      <div className="wrap figures">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          <p>
            <a className="more" href={link.href}>
              {link.label}
            </a>
          </p>
        </div>
        <div>
          <dl>
            {keys.map((k) => {
              const r = rows.find((x) => x.key === k)
              if (!r) throw new Error(`content/globals/basalt.json: no row with key "${k}"`)
              return (
                <div key={k}>
                  <dt>{r.short ?? r.name}</dt>
                  <dd>
                    {r.value} {r.unit && <small>{r.unit}</small>}
                  </dd>
                </div>
              )
            })}
          </dl>
          <p className="note">{note}</p>
        </div>
        <div>
          <h3>{documents.title}</h3>
          <p>{documents.text}</p>
          <p>
            <a className="more" href={documents.link.href}>
              {documents.link.label}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export const Basalt = async ({ title, note }: { title: string; note: string }) => {
  const { rows } = await getBasalt()
  return (
    <section className="band">
      <div className="wrap">
        <h2>{title}</h2>
        <table className="data">
          <thead>
            <tr>
              <th scope="col">Caracteristică</th>
              <th scope="col">Unitate</th>
              <th scope="col">Minim</th>
              <th scope="col">Maxim</th>
              <th scope="col">Mediu</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}>
                <th scope="row">{r.name}</th>
                <td data-label="Unitate">{r.unit || '–'}</td>
                <td data-label="Minim">{r.min ?? '–'}</td>
                <td data-label="Maxim">{r.max ?? '–'}</td>
                <td data-label="Mediu">
                  <strong>{r.value}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">{note}</p>
      </div>
    </section>
  )
}

type Doc = { title: string; scope: string; facts: { label: string; value: string }[]; link: Action }

export const Documents = ({ title, text, items }: { title: string; text: string; items: Doc[] }) => (
  <section className="band tint" id="certificate">
    <div className="wrap">
      <h2>{title}</h2>
      <p className="measure">{text}</p>
      <div className="docs">
        {items.map((d) => (
          <article key={d.title}>
            <h3>{d.title}</h3>
            <p>{d.scope}</p>
            <dl>
              {d.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <p>
              <a className="more" href={d.link.href}>
                {d.link.label}
              </a>
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
)
