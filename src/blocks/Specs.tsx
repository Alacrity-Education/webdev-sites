import React from 'react'
import { getGlobal } from '@/data/site'
import { Md } from '@/components/Md'
import { Section } from './Section'

type Row = { name: string; method: string; thin?: string; thick?: string; both?: string; unit?: string; report: string }
type Data = { rows: Row[]; reports: string[]; source: string }

const UP: Record<string, string> = { '³': '3', '¹²': '12' }
/** Superscripts from the font can be hard to read; draw them as <sup>. */
const Num: React.FC<{ children?: string }> = ({ children = '' }) => (
  <span>{children.split(/(¹²|³)/).map((s, i) => (UP[s] ? <sup key={i}>{UP[s]}</sup> : s))}</span>
)

/** Technical data. On phones each property becomes its own small list. */
export const Specs = async () => {
  const { rows, reports, source } = await getGlobal<Data>('specs')
  return (
    <Section>
      <table className="specs">
        <thead>
          <tr>
            <th scope="col">Proprietate</th>
            <th scope="col">Metodă de testare</th>
            <th scope="col">Coală 6 mm</th>
            <th scope="col">Coală 12,3 mm</th>
            <th scope="col">Unități</th>
            <th scope="col">Raport</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <th scope="row">{r.name}</th>
              <td data-label="Metodă">{r.method}</td>
              {r.both ? (
                <td colSpan={2} data-label="Rezultat">
                  {r.both}
                </td>
              ) : (
                <>
                  <td data-label="6 mm">{r.thin ? <Num>{r.thin}</Num> : <span aria-label="fără valoare">–</span>}</td>
                  <td data-label="12,3 mm">
                    <Num>{r.thick}</Num>
                  </td>
                </>
              )}
              <td data-label="Unitate">{r.unit ? <Num>{r.unit}</Num> : <span aria-label="fără unitate">–</span>}</td>
              <td data-label="Raport">{r.report}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 className="reports-title">Rapoarte de testare</h2>
      <ol className="reports">
        {reports.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ol>
      <p className="note">
        <Md>{source}</Md>
      </p>
    </Section>
  )
}
