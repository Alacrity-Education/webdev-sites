import React from 'react'
import type { Machine, Spec } from '@/types'
import { joined } from './Md'

/** Pairs become a description list; wider tables scroll inside their own frame and stack on phones (globals.css). */
export const SpecTable: React.FC<{ spec: Spec; label: string }> = ({ spec, label }) => {
  const name = spec.title ? `${label}: ${spec.title}` : `${label}, date tehnice`
  return (
    <div className="spec">
      {spec.title && <h3 className="spec-title">{spec.title}</h3>}
      {'kv' in spec ? (
        <dl className="kv">
          {spec.kv.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <div aria-label={name} className="scroll" role="region" tabIndex={0}>
          <table className={spec.head.length < 5 ? 'few' : undefined}>
            <caption className="sr">{name}</caption>
            <thead>
              <tr>
                {spec.head.map((h, i) => (
                  <th key={i} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {spec.rows.map((r, i) => (
                <tr key={i}>
                  <th scope="row">
                    {/* On phones the row is a card, so its title needs the column's name. */}
                    <span aria-hidden="true" className="stacked">
                      {/^(Caracteristică|Model)$/.test(spec.head[0]!) ? '' : `${spec.head[0]}: `}
                    </span>
                    {r[0]}
                  </th>
                  {r.slice(1).map((c, j) => (
                    <td data-empty={c === '–' || undefined} data-label={spec.head[j + 1]} key={j}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export const Specs: React.FC<{ machine: Machine }> = ({ machine }) => (
  <>
    {machine.list && (
      <ul className="dots">
        {machine.list.map((l) => (
          <li key={l}>{joined(l)}</li>
        ))}
      </ul>
    )}
    {machine.tables?.map((t, i) => <SpecTable key={i} label={machine.name} spec={t} />)}
  </>
)

/** The versions in a machine's table, for the line under its name: "Farmall 115 A, 105 A...". */
export const versions = (m: Machine): string[] => {
  const t = m.tables?.[0]
  if (!t || !('head' in t)) return []
  const list = /^(Model|Versiune|Tip|Heder|Lexion)$/.test(t.head[0]!) && !/\(|^(Greutate|Capacitate|Sarcină)/.test(t.rows[0]![0]!) ? t.rows.map((r) => r[0]!) : t.head[0] === 'Caracteristică' ? t.head.slice(1) : []
  return [...new Set(list)]
}
