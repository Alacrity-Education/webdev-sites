import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Row = { crop: string; values: string[] }

/** Hectares per crop and year. On a phone each crop becomes a small list with only the years it was grown. */
export const Areas: React.FC<SectionProps & { caption: string; years: string[]; rows: Row[]; total: Row; note?: string }> = ({
  caption,
  years,
  rows,
  total,
  note,
  ...section
}) => {
  const cells = (r: Row) =>
    r.values.map((v, i) => (
      <td className={v ? undefined : 'none'} data-year={years[i]} key={years[i]} role="cell">
        {v || (
          <>
            <span aria-hidden="true">–</span>
            <span className="sr">fără suprafață în tabel</span>
          </>
        )}
      </td>
    ))
  const row = (r: Row) => (
    <tr key={r.crop} role="row">
      <th role="rowheader" scope="row">
        {r.crop}
      </th>
      {cells(r)}
    </tr>
  )
  return (
    <Section {...section}>
      <table className="areas" role="table">
        <caption>{caption}</caption>
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">
              Cultură
            </th>
            {years.map((y) => (
              <th key={y} role="columnheader" scope="col">
                {y}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">{rows.map(row)}</tbody>
        <tfoot role="rowgroup">{row(total)}</tfoot>
      </table>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}
