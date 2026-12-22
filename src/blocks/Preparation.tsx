import React from 'react'
import { A, Md } from '@/components/Md'
import { getGlobal, getLab } from '@/data/site'
import type { Preparation } from '@/types'
import { tel } from '@/utilities/phone'
import { Missing, Section, type SectionProps, Source } from './Section'

/** The rules the laboratory publishes, one group for each kind of test. With none, the visitor is asked to call. */
export const PreparationBlock: React.FC<SectionProps> = async (section) => {
  const [{ rules = [], missing, source }, { contact, checked }] = await Promise.all([getGlobal<Preparation>('preparation'), getLab()])
  return (
    <Section {...section}>
      {rules.length ? (
        rules.map((r) => (
          <div className="device-group" key={r.title}>
            <h2>{r.title}</h2>
            <ul className="rows rows-one">
              {r.items.map((i) => (
                <li key={i}>
                  <Md>{i}</Md>
                </li>
              ))}
            </ul>
          </div>
        ))
      ) : (
        <Missing>
          <Md>{missing ?? 'regulile de pregătire pentru fiecare analiză. Întrebați la telefon înainte de recoltare.'}</Md>
        </Missing>
      )}
      {rules.length > 0 && source && (
        <Source>
          Reguli de pe <A href={source}>pagina oficială</A>, citită la {checked}.
        </Source>
      )}
      <p className="actions after">
        <a className="btn" href={tel(contact.phone)}>
          Sunați {contact.phone}
        </a>
        <A className="btn btn-line" href="/analize">
          Lista analizelor
        </A>
      </p>
    </Section>
  )
}
