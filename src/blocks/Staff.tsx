import React from 'react'
import { Cross } from '@/components/Mark'
import { Buttons, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getPeople, getServices, getStaff } from '@/data/site'
import type { Action } from '@/types'
import { DAYS, weekInShort } from '@/utilities/hours'
import { Missing, Section, type SectionProps } from './Section'
import { capital, FactList, hoursText } from './Simple'

/** Portrait, name, role and hours. */
export const Staff = async ({ people, ...section }: SectionProps & { people: string[] }) => (
  <Section {...section}>
    <ul className="people">
      {(await getPeople(people)).map((p) => (
        <li key={p.id}>
          {p.image ? <Picture alt="" focus={p.focus} media={p.image} /> : <Cross className="no-photo" />}
          <div>
            <h3>{p.name}</h3>
            <p>{p.role || <Missing>specialitatea.</Missing>}</p>
            {(p.week || p.hours) && <p className="hours">{joined(hoursText(p))}</p>}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** Every cabinet with its doctors and their hours. The laboratory has its own section. */
export const Cabinets = async ({ missing, ...section }: SectionProps & { missing?: string }) => {
  const services = (await getServices()).filter((s) => s.id !== 'laborator')
  const rows = await Promise.all(services.map(async (s) => ({ ...s, staff: await getPeople(s.people) })))
  return (
    <Section {...section}>
      {rows.map((s) => (
        <div className="cabinet" id={s.id} key={s.id}>
          <h3>{s.title}</h3>
          <div className="stack">
            {s.text && (
              <p>
                <Md>{s.text}</Md>
              </p>
            )}
            {s.staff.length > 0 && <FactList items={s.staff.map((p) => ({ label: p.name, text: hoursText(p) }))} />}
          </div>
        </div>
      ))}
      {missing && (
        <div className="after">
          <Missing>{missing}</Missing>
        </div>
      )}
    </Section>
  )
}

/** Front page: sampling and the doctors in short. */
export const Visit = async ({ actions, ...section }: SectionProps & { actions?: Action[] }) => {
  const { sampling, people } = await getStaff()
  const rows = people.filter((p) => p.short && (p.week || p.hours))
  return (
    <Section {...section}>
      <div className="visit">
        <div className="sampling">
          <h3>Recoltare de analize</h3>
          <p className="big">{sampling[0]}</p>
          <p>luni–vineri, cu programare la telefon</p>
        </div>
        <FactList items={rows.map((p) => ({ label: p.name, text: `${p.short}: ${weekOr(p.week, p.hours)}` }))} />
      </div>
      <div className="after">
        <Buttons actions={actions} outlined />
      </div>
    </Section>
  )
}
const weekOr = (week?: string[], hours?: string) => hours ?? weekInShort(week ?? [])

/** The whole week as a table; on phones a list, one person after another. */
export const Schedule = async (section: SectionProps) => {
  const { sampling, people } = await getStaff()
  const rows = [
    { id: 'recoltare', name: 'Recoltare analize', short: 'cu programare la telefon', week: sampling, hours: undefined as string | undefined },
    ...people.filter((p) => p.week || p.hours).map((p) => ({ id: p.id, name: p.name, short: p.short, week: p.week, hours: p.hours })),
  ]
  return (
    <Section {...section}>
      <table className="week">
        <thead>
          <tr>
            <th scope="col">Medic sau serviciu</th>
            {DAYS.map((d) => (
              <th key={d} scope="col">
                {capital(d)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <th scope="row">
                {r.name}
                {r.short && <span>{r.short}</span>}
              </th>
              {r.week ? (
                r.week.map((h, i) => (
                  <td key={i}>{h || <span aria-label="fără program">–</span>}</td>
                ))
              ) : (
                <td colSpan={5}>{capital(r.hours!)}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="week-list">
        <FactList items={rows.map((r) => ({ label: r.name, text: [r.short, weekOr(r.week, r.hours)].filter(Boolean).map((t) => capital(t!)).join('. ') }))} />
      </div>
    </Section>
  )
}
