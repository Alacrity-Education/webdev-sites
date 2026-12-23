import React from 'react'
import { A } from '@/components/Md'
import { DayTable, WeekTable } from '@/components/ScheduleTable'
import { getClinic, getGlobal } from '@/data/site'
import type { Cabinet } from '@/types'
import { Section, Source } from './Section'
import { type Common, End } from './Simple'

/** Published hours of the doctors: one day at a time (`day`) or the whole week by cabinet (`week`). */
export const Schedule: React.FC<Common & { mode: 'day' | 'week' }> = async ({ mode, actions, missing, ...section }) => {
  const [{ cabinets }, { official, checked }] = await Promise.all([getGlobal<{ cabinets: Cabinet[] }>('schedule'), getClinic()])
  const Table = mode === 'day' ? DayTable : WeekTable
  return (
    <Section {...section}>
      <Table cabinets={cabinets} />
      <Source>
        Orele sunt cele de pe <A href={`${official.url}servicii.html`}>site-ul clinicii</A>, citite la {checked}. Acolo nu au dată: sunați înainte de a veni.
        {mode === 'week' && ' „CAS” arată cabinetele la care clinica scrie „Decontare CAS cu bilet de trimitere de la medicul de familie”; confirmați și asta la telefon.'}
      </Source>
      <End actions={actions} missing={missing} />
    </Section>
  )
}
