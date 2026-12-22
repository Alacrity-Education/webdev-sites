'use client'
import React, { useState } from 'react'
import { Section, type SectionProps } from './Section'

/** Bank accounts, in groups of four, with a button that copies the number without spaces. */
export const Accounts: React.FC<SectionProps & { items: { bank: string; iban: string }[] }> = ({ items, ...section }) => {
  const [copied, setCopied] = useState('')
  const copy = async (iban: string) => {
    try {
      await navigator.clipboard.writeText(iban.replaceAll(' ', ''))
      setCopied(iban)
    } catch {
      setCopied('')
    }
  }
  return (
    <Section {...section}>
      <ul className="accounts">
        {items.map((a) => (
          <li key={a.iban}>
            <span>{a.bank}</span>
            <strong>{a.iban}</strong>
            <button aria-label={`Copiază contul de la ${a.bank}`} className="btn btn-line" onClick={() => copy(a.iban)} type="button">
              {copied === a.iban ? 'Copiat' : 'Copiază'}
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="sr">
        {copied && 'Contul a fost copiat.'}
      </p>
    </Section>
  )
}
