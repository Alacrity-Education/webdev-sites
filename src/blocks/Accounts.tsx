import React from 'react'
import { FactList, type Fact } from '@/components/FactList'
import { Section, type SectionProps } from './Section'
import { CopyButton } from './CopyButton'

/** Donation accounts. `iban` is written without spaces, as published; it is shown in groups of four. */
export const Accounts: React.FC<SectionProps & { accounts: { currency: string; iban: string }[]; facts: Fact[] }> = ({
  accounts,
  facts,
  ...section
}) => (
  <Section {...section}>
    <ul className="accounts">
      {accounts.map((a) => (
        <li key={a.iban}>
          <div>
            <h3>{a.currency}</h3>
            <p className="iban">
              {a.iban.match(/.{1,4}/g)!.map((g, i) => (
                <React.Fragment key={i}>
                  {i > 0 && ' '}
                  <span>{g}</span>
                </React.Fragment>
              ))}
            </p>
          </div>
          <CopyButton label={a.currency.toLowerCase()} value={a.iban} />
        </li>
      ))}
    </ul>
    <FactList items={facts} />
  </Section>
)
