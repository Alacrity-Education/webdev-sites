import React from 'react'
import { A } from '@/components/Md'
import { DayTable, WeekTable } from '@/components/ScheduleTable'
import { getClinic, getGlobal } from '@/data/site'
import type { Cabinet } from '@/types'
import { Section, Source } from './Section'
import { type Common, End } from './Simple'

/** Published hours of the doctors: one day at a time (`day`) or the whole week by cabinet (`week`). */
export const Schedule: React.FC<Common & { mode: 'day' | 'week' }> = async ({ mode, actions, missing, ...section }) => {
  const { cabinets } = await getGlobal<{ cabinets: Cabinet[] }>('schedule')
  const Table = mode === 'day' ? DayTable : WeekTable
  return (
    <Section {...section}>
      <Table cabinets={cabinets} />
      <Source>
        Sunați înainte de a veni, ca să confirmați ora.
        {mode === 'week' && ' „CAS” înseamnă decontare CAS cu bilet de trimitere de la medicul de familie; confirmați și asta la telefon.'}
      </Source>
      <End actions={actions} missing={missing} />
    </Section>
  )
}
