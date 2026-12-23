import React from 'react'
import { joined, List } from '@/components/Md'
import { GlassDrawing, ProfileDrawing } from '@/components/ProductDrawing'
import { getGlass, getProfiles } from '@/data/site'
import type { Glass, Profile } from '@/types'
import { Section, type SectionProps } from './Section'

type Column<T> = [label: string, get: (row: T) => string]

const PROFILE: Column<Profile>[] = [
  ['Grosime ramă', (p) => p.frame],
  ['Camere', (p) => p.chambers],
  ['Garnituri', (p) => p.seals],
  ['Izolare termică, Uf', (p) => p.thermal],
  ['Izolare fonică, Rw,P', (p) => p.sound],
  ['Etanșeitate la aer', (p) => p.air],
  ['Etanșeitate la ploaie', (p) => p.rain],
]
const SHORT = [0, 1, 3, 4].map((i) => PROFILE[i]!)
const GLASS: Column<Glass>[] = [
  ['Configurație', (g) => g.build],
  ['Grosime totală', (g) => `${g.total} mm`],
  ['Coeficient termic, Ug', (g) => g.ug],
  ['Transmitanța luminii', (g) => g.light],
  ['Transmitanța UV', (g) => g.uv],
]

/** One row for each product, with its drawing first. On phones each row becomes a card. */
function Table<T extends { id: string; name: string }>({ rows, columns, first, draw, link }: { rows: T[]; columns: Column<T>[]; first: string; draw: (row: T) => React.ReactNode; link?: boolean }) {
  return (
    <table className="compare">
      <thead>
        <tr>
          <th scope="col">{first}</th>
          {columns.map(([label]) => (
            <th key={label} scope="col">
              {joined(label)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <th scope="row">
              {draw(r)}
              {link ? <a href={`/produse/ferestre#${r.id}`}>{joined(r.name)}</a> : <span>{joined(r.name)}</span>}
            </th>
            {columns.map(([label, get]) => (
              <td data-label={label} key={label}>
                <span>{joined(get(r))}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** The Rehau profiles; `short` leaves out what the front page does not need. */
export async function ProfileTable({ short, ...section }: SectionProps & { short?: boolean }) {
  return (
    <Section {...section}>
      <Table columns={short ? SHORT : PROFILE} draw={(p) => <ProfileDrawing depth={p.depth} glass={p.glass} />} first="Profil" link rows={await getProfiles()} />
    </Section>
  )
}

export async function GlassTable(section: SectionProps) {
  return (
    <Section {...section}>
      <Table columns={GLASS} draw={(g) => <GlassDrawing argon={g.argon} panes={g.panes} total={g.total} />} first="Geam" rows={await getGlass()} />
    </Section>
  )
}

/** Every profile with its figures and what it brings. */
export async function ProfileSheets(section: SectionProps) {
  return (
    <Section {...section}>
      <ul className="sheets">
        {(await getProfiles()).map((p) => (
          <li id={p.id} key={p.id}>
            <div>
              <ProfileDrawing depth={p.depth} glass={p.glass} />
              <h3>{joined(p.name)}</h3>
            </div>
            <dl className="facts">
              {([['Grosime sticlă', (x) => x.glazing], ...PROFILE] as Column<Profile>[]).map(([label, get]) => (
                <div key={label}>
                  <dt>{joined(label)}</dt>
                  <dd>{joined(get(p))}</dd>
                </div>
              ))}
            </dl>
            <List items={p.points} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
