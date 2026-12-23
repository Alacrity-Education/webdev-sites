import React from 'react'
import { A, Buttons, joined, Md } from '@/components/Md'
import { getSales } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The farm's year starts with the wheat harvest, so no season is cut in two. */
const MONTHS = ['iul', 'aug', 'sep', 'oct', 'nov', 'dec', 'ian', 'feb', 'mar', 'apr', 'mai', 'iun']
const place = (month: number) => (month + 5) % 12

/**
 * When each crop is available, as published in the sales table: months in words and as a strip.
 * `only` keeps the rows of one crop page; `short` leaves out the packaging.
 */
export async function Calendar({ only, short, note, actions, ...section }: SectionProps & { only?: string; short?: boolean; note?: string; actions?: Action[] }) {
  const rows = (await getSales()).filter((r) => !only || r.href === only)
  return (
    <Section {...section}>
      <table className={`sales${short ? ' sales-short' : ''}`}>
        <thead>
          <tr>
            <th scope="col">Produs</th>
            <th scope="col">Disponibilitate</th>
            {!short && <th scope="col">Ambalaj</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.product}>
              <th scope="row">{only ? r.product : <A href={r.href}>{r.product}</A>}</th>
              <td>
                {r.months}
                <span aria-hidden="true" className="months">
                  {MONTHS.map((m, i) => (
                    <span data-on={i >= place(r.from) && i <= place(r.to) ? '' : undefined} key={m}>
                      {m[0]}
                      <i>{m.slice(1)}</i>
                    </span>
                  ))}
                </span>
              </td>
              {!short && <td>{joined(r.pack)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </Section>
  )
}
