import Link from 'next/link'
import React from 'react'
import { DoctorHours } from '@/components/DoctorHours'
import { joined } from '@/components/Md'
import { type Row, Schedule } from '@/components/Schedule'
import { StripKey, WeekStrip } from '@/components/WeekStrip'
import { getSpecialties, specialtyHref } from '@/data/site'
import type { Doctor } from '@/types'
import { Missing, Section, type SectionProps } from './Section'

/** A speciality without a named doctor still gets its row. */
const orNobody = (doctors: Doctor[]): Doctor[] => (doctors.length ? doctors : [{ name: '', hours: [] }])

/** Doctors who share the same hours on one line. A doctor whose days need a call first is shown without them. */
const together = (doctors: Doctor[]) => {
  const rows = new Map<string, { names: string[]; doctor: Doctor }>()
  for (const d of orNobody(doctors)) {
    const doctor: Doctor = d.status === 'confirm' ? { name: d.name, hours: [] } : d
    const key = `${doctor.status} ${JSON.stringify(doctor.hours)}`
    rows.set(key, { doctor, names: [...(rows.get(key)?.names ?? []), ...(d.name ? [d.name] : [])] })
  }
  return [...rows.values()]
}

/** Front page: every speciality in its group, with the days of the week as a strip, the doctor and the hours. */
export const Directory: React.FC<SectionProps> = async (section) => {
  const { groups } = await getSpecialties()
  return (
    <Section {...section}>
      <StripKey />
      <div className="directory">
        {groups.map((g) => (
          <div key={g.id}>
            <h3>
              <Link href={g.href}>{g.title}</Link>
            </h3>
            <ul>
              {g.items.map((s) => (
                <li key={s.id}>
                  <Link href={specialtyHref(g, s)}>{s.name}</Link>
                  <WeekStrip doctors={s.doctors} />
                  <span className="directory-doctors">
                    {together(s.doctors).map(({ names, doctor }) => (
                      <span className="line" key={names[0] ?? s.id}>
                        <span>
                          {names.map((n) => (
                            <span className="line" key={n}>
                              {n}
                            </span>
                          ))}
                        </span>
                        <DoctorHours doctor={doctor} />
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

/** The whole timetable, with search. */
export const ScheduleBlock: React.FC<SectionProps> = async (section) => {
  const { groups } = await getSpecialties()
  const rows: Row[] = groups.flatMap((g) =>
    g.items.flatMap((s) =>
      orNobody(s.doctors).map((d) => ({
        specialty: s.name,
        href: specialtyHref(g, s),
        words: [s.name, s.words, s.text, ...(s.list ?? []), d.name, d.title, d.skills].join(' '),
        doctor: d,
      })),
    ),
  )
  return (
    <Section {...section}>
      <Schedule rows={rows} />
    </Section>
  )
}

export const DoctorList: React.FC<{ doctors: Doctor[] }> = ({ doctors }) => (
  <ul className="doctors">
    {doctors.map((d) => (
      <li key={d.name}>
        <div>
          <strong>{d.name}</strong>
          {d.title && <span className="line muted">{joined(d.title)}</span>}
          {d.skills && <span className="line muted">{joined(d.skills)}</span>}
        </div>
        <DoctorHours doctor={d} />
      </li>
    ))}
  </ul>
)

/** The specialities of one group: what is done there, who consults and when. */
export const SpecialtiesBlock: React.FC<SectionProps & { group: string }> = async ({ group, ...section }) => {
  const g = (await getSpecialties()).groups.find((x) => x.id === group)!
  return (
    <Section {...section}>
      <ul className="specialties">
        {g.items.map((s) => (
          <li id={s.id} key={s.id}>
            <div className="stack">
              <h2>{s.href ? <Link href={s.href}>{s.name}</Link> : s.name}</h2>
              {s.text && <p>{joined(s.text)}</p>}
              {s.list && (
                <ul className="dots">
                  {s.list.map((x) => (
                    <li key={x}>{joined(x)}</li>
                  ))}
                </ul>
              )}
            </div>
            {s.missing ? <Missing>{s.missing}</Missing> : <DoctorList doctors={s.doctors} />}
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** The doctors of one speciality, for its own page. */
export const DoctorsBlock: React.FC<SectionProps & { of: string }> = async ({ of, ...section }) => {
  const s = (await getSpecialties()).groups.flatMap((g) => g.items).find((x) => x.id === of)!
  return (
    <Section {...section}>
      <DoctorList doctors={s.doctors} />
    </Section>
  )
}
