import Link from 'next/link'
import React from 'react'
import { DoctorRow } from '@/components/DoctorRow'
import { A, joined } from '@/components/Md'
import { cards, getDoctors, getLab, getServices } from '@/data/site'
import type { Service } from '@/types'
import { daysText } from '@/utilities/days'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps, Source } from './Section'

const to = (s: Service) => s.href ?? `/specialitati#${s.id}`

/** Every service of the official list, in groups, each with a link to its place here. */
export const ServicesBlock: React.FC<SectionProps> = async (section) => {
  const [{ groups, source }, { checked }] = await Promise.all([getServices(), getLab()])
  return (
    <Section {...section}>
      {groups.map((g) => (
        <div className="service-group" key={g.id}>
          <h2>{g.title}</h2>
          <ul className="service-list">
            {g.items.map((s) => (
              <li key={s.id}>
                <Link href={to(s)}>{s.name}</Link>
                {s.text && <span>{joined(s.text)}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Source>
        Lista de pe <A href={source}>pagina oficială „Servicii”</A>, citită la {checked}.
      </Source>
    </Section>
  )
}

/** Services without a page of their own: what is done there, who consults and when. `short`: only names and days, for the front page. */
export const SpecialtiesBlock: React.FC<SectionProps & { short?: boolean }> = async ({ short, ...section }) => {
  const [services, { items: doctors, source }, { checked }] = await Promise.all([getServices(), getDoctors(), getLab()])
  const items = cards(services)
  // A doctor with two specialities has hours marked with the one they are for.
  const of = (s: Service) =>
    doctors.filter((d) => s.doctors.includes(d.id)).map((d) => ({ ...d, hours: d.hours.filter((h) => !h.label || h.label === s.name.toLowerCase()) }))
  if (short)
    return (
      <Section {...section}>
        <ul className="days-list">
          {items.map((s) => (
            <li key={s.id}>
              <Link href={to(s)}>{s.name}</Link>
              <span>{daysText([...new Set(of(s).flatMap((d) => d.hours.flatMap((h) => h.days)))].sort())}</span>
            </li>
          ))}
        </ul>
        <p className="actions after">
          <Link className="btn" href="/medici">
            Medici și ore de consultație
          </Link>
        </p>
        <Source>
          Zilele sunt cele de pe <A href={source}>pagina oficială „Medici”</A>, citită la {checked}. Pagina nu are dată: sunați înainte de a veni.
        </Source>
      </Section>
    )
  return (
    <Section {...section}>
      <ul className="specialties">
        {items.map((s) => (
          <li id={s.id} key={s.id}>
            <div className="stack">
              <h2>{s.name}</h2>
              {s.text && <p>{joined(s.text)}</p>}
              {s.list && (
                <ul className="dots">
                  {s.list.map((x) => (
                    <li key={x}>{joined(x)}</li>
                  ))}
                </ul>
              )}
              {s.phone && (
                <p>
                  Telefon: <a href={tel(s.phone)}>{s.phone}</a>
                </p>
              )}
              <p>
                <A href={s.official}>
                  Pagina oficială<span className="sr">: {s.name}</span>
                </A>
              </p>
            </div>
            <ul className="doctors">
              {of(s).map((d) => (
                <DoctorRow doctor={d} key={d.id} />
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <Source>
        Medicii și orele sunt de pe <A href={source}>pagina oficială „Medici”</A>, citită la {checked}. Pagina nu are dată: sunați înainte de a veni.
      </Source>
    </Section>
  )
}
