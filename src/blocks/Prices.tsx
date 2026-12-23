import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Published prices, with where and when they were published. */
export const Prices: React.FC<SectionProps & { items: { name: string; detail?: string; price: string }[]; head: string; note?: string }> = ({ items, head, note, ...section }) => (
  <Section {...section}>
    <table className="prices">
      <thead>
        <tr>
          <th scope="col">Utilaj</th>
          <th scope="col">{joined(head)}</th>
        </tr>
      </thead>
      <tbody>
        {items.map((i) => (
          <tr key={i.name + i.detail}>
            <th scope="row">
              {joined(i.name)}
              {i.detail && <span>{joined(i.detail)}</span>}
            </th>
            <td>{joined(i.price)}</td>
          </tr>
        ))}
      </tbody>
    </table>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
