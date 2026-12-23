import React from 'react'
import { A, joined } from '@/components/Md'
import { getBar } from '@/data/site'
import { FileList } from './Files'
import { DutyState } from './DutyState'
import { Section, type SectionProps } from './Section'

/** The duty tables of one period, from bar.json. */
export async function Duty(section: SectionProps) {
  const { duty } = await getBar()
  return (
    <Section {...section}>
      <h3 className="duty-period">
        {joined(duty.period.replace(/^./, (c) => c.toUpperCase()))} <DutyState from={duty.from} to={duty.to} />
      </h3>
      <FileList items={duty.lists} />
      <p className="note">
        Fiecare tabel arată zilele de serviciu și telefoanele avocaților. Tabelele mai noi apar pe{' '}
        <A href={duty.archive}>pagina de anunțuri SAJ, de pe site-ul oficial</A>.
      </p>
    </Section>
  )
}
