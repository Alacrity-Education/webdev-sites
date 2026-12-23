import React from 'react'
import { PriceRows } from '@/components/PriceRows'
import { TestSearch } from '@/components/TestSearch'
import { getClinic, getGlobal, getLab, getSpecialties } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** Prices of every specialty, or of one (`of`). */
export const Prices: React.FC<SectionProps & { of?: string }> = async ({ of, ...section }) => {
  const items = (await getSpecialties()).filter((s) => s.prices && (!of || s.id === of))
  if (of)
    return (
      <Section {...section}>
        <PriceRows items={items[0]!.prices!} />
        {items[0]!.priceNote && <p className="note">{items[0]!.priceNote}</p>}
      </Section>
    )
  return (
    <Section {...section}>
      <div className="price-groups">
        {items.map((s) => (
          <section className="price-group" id={s.id} key={s.id}>
            <h2>{s.name}</h2>
            <PriceRows items={s.prices!} />
            {s.priceNote && <p className="note">{s.priceNote}</p>}
          </section>
        ))}
      </div>
    </Section>
  )
}

export const Tests: React.FC<SectionProps> = async (section) => {
  const [lab, { contact }] = await Promise.all([getLab(), getClinic()])
  return (
    <Section {...section}>
      <TestSearch example={lab.example} groups={lab.groups} phone={contact.phone} />
    </Section>
  )
}

/** Analyses paid by the insurance house, in groups. */
export const Reimbursed: React.FC<SectionProps> = async (section) => {
  const { groups } = await getGlobal<{ groups: { name: string; items: string[] }[] }>('reimbursed')
  return (
    <Section {...section}>
      <div className="details">
        {groups.map((g) => (
          <details key={g.name}>
            <summary>{g.name}</summary>
            <ul className="columns">
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </Section>
  )
}
