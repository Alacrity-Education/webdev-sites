import React from 'react'
import { A, Buttons } from '@/components/Md'
import { getLab } from '@/data/site'
import type { Action, HoursRow } from '@/types'
import { tel } from '@/utilities/phone'
import { mapSearch } from './Points'
import { Section, type SectionProps } from './Section'

export const HoursTable: React.FC<{ rows: HoursRow[]; caption: string }> = ({ rows, caption }) => (
  <table className="hours">
    <caption className="sr">{caption}</caption>
    <thead>
      <tr>
        <td />
        <th scope="col">Luni–vineri</th>
        <th scope="col">Sâmbătă</th>
      </tr>
    </thead>
    <tbody>
      {rows.map((r) => (
        <tr key={r.label}>
          <th scope="row">{r.label}</th>
          <td>{r.weekdays}</td>
          <td>
            {r.saturday ?? (
              <>
                <span aria-hidden="true">–</span>
                <span className="sr">fără program</span>
              </>
            )}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
)

/** Hours of the head office, with its address and phone. */
export const ScheduleBlock: React.FC<SectionProps & { actions?: Action[] }> = async ({ actions, ...section }) => {
  const { points } = await getLab()
  const p = points[0]!
  return (
    <Section {...section}>
      <div className="schedule">
        <HoursTable caption={`Program, ${p.address}`} rows={p.hours!} />
        <div className="stack">
          <p className="big">
            <a href={tel(p.phone)}>{p.phone}</a>
          </p>
          <address>
            {p.address}
            <span className="line">{p.town}</span>
          </address>
          <p>
            <A href={mapSearch(p)}>Căutați adresa pe hartă</A>
          </p>
          <Buttons actions={actions} />
        </div>
      </div>
    </Section>
  )
}
