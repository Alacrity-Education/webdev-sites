import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Tariffs as Data } from '@/types'
import { Section, type SectionProps } from './Section'

/** Prices from content/globals/tariffs.json: all of them, or only the ones named in `ids`. */
export const Tariffs: React.FC<SectionProps & { ids?: string[]; terms?: boolean }> = async ({ ids, terms, ...section }) => {
  const t = await getGlobal<Data>('tariffs')
  const items = ids ? ids.map((id) => t.items.find((i) => i.id === id)!) : t.items
  return (
    <Section {...section}>
      <table className="tariffs">
        <thead className="sr">
          <tr>
            <th scope="col">Serviciu</th>
            <th scope="col">Tarif informativ, fără TVA</th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.id}>
              <th scope="row">
                {joined(i.label)}
                {i.note && <small>{joined(i.note)}</small>}
              </th>
              <td>
                <strong>{joined(i.price)}</strong>
                {i.unit && <small>{i.unit}</small>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {terms && (
        <div className="terms">
          <Paragraphs text={t.terms} />
        </div>
      )}
    </Section>
  )
}
