import Link from 'next/link'
import React from 'react'
import { A } from '@/components/Md'
import { Schedule } from '@/components/Schedule'
import { getGlobal, getLab } from '@/data/site'
import type { Specialties, Tests } from '@/types'
import { daysText } from '@/utilities/days'
import { count } from '@/utilities/text'
import { Section, type SectionProps, Source } from './Section'

/** The doctors' timetable (content/globals/specialties.json). */
export const SpecialtiesBlock: React.FC<SectionProps> = async (section) => {
  const [{ items = [], source }, { checked }] = await Promise.all([getGlobal<Specialties>('specialties'), getLab()])
  return (
    <Section {...section}>
      <Schedule items={items} />
      <Source>
        Medicii și orele de pe <A href={source!}>pagina oficială „Specialități”</A>, citită la {checked}.
      </Source>
    </Section>
  )
}

/** Front page: the doctors' practices and the laboratory, side by side. */
export const Offer: React.FC = async () => {
  const [t, s, { checked }] = await Promise.all([getGlobal<Tests>('tests'), getGlobal<Specialties>('specialties'), getLab()])
  const groups = t.groups ?? []
  return (
    <Section>
      <div className="offer">
        <div className="offer-side">
          <h2>Cabinete medicale</h2>
          <p>Medici de specialitate și zilele de consultație publicate.</p>
          <ul className="offer-list">
            {(s.items ?? []).map((x) => (
              <li key={x.name}>
                <strong>{x.name}</strong>
                <span>
                  {daysText([...new Set(x.doctors.flatMap((d) => d.hours.flatMap((h) => h.days)))].sort()) || 'program nepublicat'}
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
        Sursa: paginile oficiale <A href={s.source!}>Specialități</A> și <A href={t.source!}>Analize</A>, citite la {checked}. Programul medicilor nu are dată; sunați înainte de a veni.
      </Source>
    </Section>
  )
}
