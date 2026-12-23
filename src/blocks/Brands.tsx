import React from 'react'
import { A, Md } from '@/components/Md'
import { Symbol, type SymbolName } from '@/components/Symbol'
import { Section, type SectionProps } from './Section'

type Group = { symbol: SymbolName; title: string; brands: string[]; href: string }

/** The three kinds of parts side by side, each with its brands. */
export const Brands: React.FC<SectionProps & { groups: Group[]; note?: string }> = ({ groups, note, ...section }) => (
  <Section {...section}>
    <ul className="brands">
      {groups.map((g) => (
        <li key={g.title}>
          <Symbol name={g.symbol} />
          <h3>
            <A href={g.href}>{g.title}</A>
          </h3>
          <ul>
            {g.brands.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
