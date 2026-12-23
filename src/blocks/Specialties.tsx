import Link from 'next/link'
import React from 'react'
import { Schedule } from '@/components/Schedule'
import { getGlobal } from '@/data/site'
import type { Specialties, Tests } from '@/types'
import { daysText } from '@/utilities/days'
import { count } from '@/utilities/text'
import { Section, type SectionProps, Source } from './Section'

/** The doctors' timetable (content/globals/specialties.json). */
export const SpecialtiesBlock: React.FC<SectionProps> = async (section) => {
  const { items = [] } = await getGlobal<Specialties>('specialties')
  return (
    <Section {...section}>
      <Schedule items={items} />
    </Section>
  )
}

/** Front page: the doctors' practices and the laboratory, side by side. */
export const Offer: React.FC = async () => {
  const [t, s] = await Promise.all([getGlobal<Tests>('tests'), getGlobal<Specialties>('specialties')])
  const groups = t.groups ?? []
  return (
    <Section>
      <div className="offer">
        <div className="offer-side">
          <h2>Cabinete medicale</h2>
          <p>Medici de specialitate și zilele lor de consultație.</p>
          <ul className="offer-list">
            {(s.items ?? []).map((x) => (
              <li key={x.name}>
                <strong>{x.name}</strong>
                <span>
                  {daysText([...new Set(x.doctors.flatMap((d) => d.hours.flatMap((h) => h.days)))].sort()) || 'sunați pentru program'}
                </span>
              </li>
            ))}
          </ul>
          <Link className="btn" href="/specialitati">
            Medici și ore
          </Link>
        </div>
        <div className="offer-side">
          <h2>Analize medicale</h2>
          <p>Laboratorul este în incinta centrului medical.</p>
          <form action="/analize" className="search" role="search">
            <label htmlFor="t-q">Căutați o analiză</label>
            <div>
              <input id="t-q" name="q" placeholder={t.example && `de exemplu ${t.example}`} type="search" />
              <button className="btn" type="submit">
                Căutați
              </button>
            </div>
          </form>
          <ul className="offer-list">
            {groups.map((g) => (
              <li key={g.id}>
                <Link href={`/analize#${g.id}`}>{g.name}</Link>
                <span>{count(g.tests.length, 'analiză', 'analize')}</span>
              </li>
            ))}
          </ul>
          <Link className="btn" href="/analize">
            Toată lista
          </Link>
        </div>
      </div>
      <Source>
        Programul medicilor se poate schimba. Sunați înainte de a veni.
      </Source>
    </Section>
  )
}
