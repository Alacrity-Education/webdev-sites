import React from 'react'

import { CopyButton } from '@/components/site/CopyButton'
import { Rich, Section, type Common } from '@/components/site/ui'

/** Bank accounts, each with a button that copies the number. */
export const Accounts: React.FC<Common & { items: { label: string; iban: string }[]; notes: string[] }> = ({
  items,
  notes,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="accounts">
      {items.map((a) => (
        <li key={a.iban}>
          <h3>{a.label}</h3>
          <span className="iban">
            {a.iban.split(' ').map((g, i) => (
              <React.Fragment key={i}>
                <span>{g}</span>{' '}
              </React.Fragment>
            ))}
          </span>
          <CopyButton text={a.iban.replace(/ /g, '')} label={a.label} />
        </li>
      ))}
    </ul>
    <div className="prose after">
      {notes.map((n) => (
        <p key={n}>
          <Rich text={n} />
        </p>
      ))}
    </div>
  </Section>
)
