import React from 'react'
import { Chambers } from '@/components/Chambers'
import { A, joined } from '@/components/Md'
import { getSystems } from '@/data/site'
import type { System } from '@/types'
import { Section, type SectionProps } from './Section'

/** The window systems as cards: a diagram of the profile and the figures that tell them apart. */
export async function SystemCards(section: SectionProps) {
  const list = await getSystems()
  return (
    <Section {...section}>
      <ul className="systems">
        {list.map((s) => (
          <li key={s.id}>
            <A className="system" href={s.href}>
              <h3>{s.name}</h3>
              <Chambers chambers={s.chambers} depth={s.depth} />
              <p>{joined(s.short)}</p>
              <dl>
                <div>
                  <dt>Camere</dt>
                  <dd>{s.chambers}</dd>
                </div>
                <div>
                  <dt>Clasa profilelor</dt>
                  <dd>{s.grade}</dd>
                </div>
                <div>
                  <dt>Transfer termic, ramă și cercevea</dt>
                  <dd>până la {joined(s.thermal)}</dd>
                </div>
                <div>
                  <dt>Pachet de geam</dt>
                  <dd>{joined(s.pack)}</dd>
                </div>
              </dl>
              <span className="more">Vedeți {joined(s.name)}</span>
            </A>
          </li>
        ))}
      </ul>
    </Section>
  )
}

const ROWS: [string, (s: System) => string | string[]][] = [
  ['Profil', (s) => s.profile],
  ['Număr de camere', (s) => String(s.chambers)],
  ['Clasa profilelor', (s) => s.grade],
  ['Adâncime de montaj', (s) => `${s.depth} mm`],
  ['Etanșare', (s) => s.seals],
  ['Armătură', (s) => s.steel],
  ['Transfer termic, ramă și cercevea, profil armat', (s) => `până la ${s.thermal}`],
  ['Protecție fonică', (s) => s.sound],
  ['Vitraj', (s) => s.glazing],
  ['Feronerie', (s) => s.hardware],
  ['Siguranță la efracție', (s) => s.burglary],
  ['Garanție', (s) => s.warranty],
]
const Value: React.FC<{ v: string | string[] }> = ({ v }) =>
  Array.isArray(v) ? (
    <>
      {v.map((l) => (
        <span className="line" key={l}>
          {joined(l)}
        </span>
      ))}
    </>
  ) : (
    <>{joined(v)}</>
  )

/** All systems side by side. On phones each row becomes a small block. */
export async function SystemTable(section: SectionProps) {
  const list = await getSystems()
  return (
    <Section {...section}>
      <table className="compare">
        <thead>
          <tr>
            <td />
            {list.map((s) => (
              <th key={s.id} scope="col">
                {joined(s.name)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([label, get]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {list.map((s) => (
                <td data-label={s.name} key={s.id}>
                  <span>
                    <Value v={get(s)} />
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
}

/** The figures of one system, on its own page. */
export async function SystemSheet({ system, ...section }: SectionProps & { system: string }) {
  const s = (await getSystems()).find((x) => x.id === system)
  if (!s) throw new Error(`content/globals/systems.json: no system "${system}"`)
  return (
    <Section {...section}>
      <dl className="facts">
        {ROWS.map(([label, get]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <Value v={get(s)} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
