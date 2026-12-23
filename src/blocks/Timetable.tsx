import Link from 'next/link'
import React from 'react'
import { DayPlan, type PlanRow } from '@/components/DayPlan'
import { Cas } from '@/components/Hours'
import { doctorHref, doctorsOf, getLab, getSpecialties } from '@/data/site'
import { capital, type Day, DAYS } from '@/utilities/hours'
import { Section, type SectionProps } from './Section'

const load = async () => {
  const [specialties, lab] = await Promise.all([getSpecialties(), getLab()])
  const groups = await Promise.all(specialties.map(async (s) => ({ name: s.name, doctors: (await doctorsOf(s)).filter((d) => d.days) })))
  // A doctor of two specialties has one set of hours, under the first.
  const seen = new Set<string>()
  return {
    lab,
    groups: groups.map((g) => ({ ...g, doctors: g.doctors.filter((d) => !seen.has(d.id) && seen.add(d.id)) })).filter((g) => g.doctors.length),
  }
}

const CasNote: React.FC = () => (
  <p className="note">
    <Cas /> înseamnă program în contract cu Casa de Asigurări de Sănătate.
  </p>
)

/** Front page: one day at a time. */
export const Plan: React.FC<SectionProps> = async (section) => {
  const { groups, lab } = await load()
  const rows: PlanRow[] = [
    ...groups
      .filter((g) => g.name !== 'Laborator')
      .flatMap((g) => g.doctors.map((d) => ({ name: d.name, what: g.name, href: doctorHref(d), days: d.days! }))),
    { name: lab.rows[0]!.label, what: 'Laborator', href: '/laborator', lab: true, days: lab.rows[0]!.days },
  ]
  return (
    <Section {...section}>
      <DayPlan rows={rows} />
      <CasNote />
    </Section>
  )
}

/** The whole week. A table on wide screens; on phones each person's days are listed under the name. */
export const Timetable: React.FC<SectionProps> = async (section) => {
  const { groups, lab } = await load()
  const cells = (days: Day[]) =>
    days.map((d, i) => (
      <td data-day={capital(DAYS[i]!)} data-empty={!d || undefined} key={i} role="cell">
        {d ? (
          <div>
            {d.t.map((t) => (
              <span className="time" key={t}>
                {t}
              </span>
            ))}
            {d.cas && <Cas />}
          </div>
        ) : (
          <span aria-label="fără program">–</span>
        )}
      </td>
    ))
  const rows = groups.flatMap((g) => g.doctors.map((d, i) => ({ d, g: i ? '' : g.name })))
  return (
    <Section {...section}>
      <table className="timetable" role="table">
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">
              Medic
            </th>
            {DAYS.map((d) => (
              <th key={d} role="columnheader" scope="col">
                {capital(d)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map(({ d, g }) => (
            <React.Fragment key={d.id}>
              {g && (
                <tr className="timetable-group" role="row">
                  <th colSpan={6} role="rowheader" scope="rowgroup">
                    {g}
                  </th>
                </tr>
              )}
              <tr role="row">
                <th role="rowheader" scope="row">
                  <Link href={doctorHref(d)}>{d.name}</Link>
                  <small>{d.role}</small>
                </th>
                {cells(d.days!)}
              </tr>
            </React.Fragment>
          ))}
          {lab.rows.map((r) => (
            <React.Fragment key={r.label}>
              {r.group && (
                <tr className="timetable-group" role="row">
                  <th colSpan={6} role="rowheader" scope="rowgroup">
                    {r.group}
                  </th>
                </tr>
              )}
              <tr role="row">
                <th role="rowheader" scope="row">
                  {r.label}
                </th>
                {cells(r.days)}
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
      <CasNote />
    </Section>
  )
}
