import Link from 'next/link'
import React from 'react'
import { Hours } from '@/components/Hours'
import { Paragraphs } from '@/components/Md'
import { doctorHref, doctorsOf, getClinic, getDoctors, getSpecialties, specialtyHref } from '@/data/site'
import type { Doctor } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** Doctors with their hours: all of them, or those of one specialty (`of`). */
export const DoctorsBlock: React.FC<SectionProps & { of?: string }> = async ({ of, ...section }) => {
  const [{ items }, specialties] = await Promise.all([getDoctors(), getSpecialties()])
  const one = of ? specialties.find((s) => s.id === of) : undefined
  if (of && !one) throw new Error(`content/pages: no specialty "${of}"`)
  const list = one ? await doctorsOf(one) : items
  const Name = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="doctors">
        {list.map((d) => (
          <li id={of ? undefined : d.id} key={d.id}>
            <div>
              <Name>{d.page || of ? <Link href={doctorHref(d)}>{d.name}</Link> : d.name}</Name>
              <p>{d.role}</p>
              {d.skills && <p className="muted">{d.skills}</p>}
            </div>
            {d.days && <Hours days={d.days} />}
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** One doctor's own page: hours beside the biography. */
export const DoctorBlock: React.FC<{ of: string }> = async ({ of }) => {
  const [{ items }, specialties, { contact }] = await Promise.all([getDoctors(), getSpecialties(), getClinic()])
  const d = items.find((x) => x.id === of) as Doctor
  const his = specialties.filter((s) => s.doctors.includes(of))
  return (
    <Section>
      <div className="doctor">
        <div className="stack">
          <h2>Pregătire și experiență</h2>
          <Paragraphs text={d.bio} />
        </div>
        <div className="panel stack">
          <h2>Program la clinică</h2>
          <p>
            Înainte de a veni, sunați la <a href={tel(contact.phone)}>{contact.phone}</a> ca să confirmați medicul, ziua și ora.
          </p>
          {d.days && <Hours days={d.days} />}
          {his.map((s) => (
            <p key={s.id}>
              <Link href={specialtyHref(s)}>{s.id === 'laborator' ? 'Laboratorul de analize' : `${s.name}: medici și prețuri`}</Link>
            </p>
          ))}
        </div>
      </div>
    </Section>
  )
}

export const Staff: React.FC<SectionProps> = async (section) => (
  <Section {...section}>
    <ul className="staff">
      {(await getDoctors()).staff.map((p) => (
        <li key={p.name}>
          <strong>{p.name}</strong> <span>{p.role}</span>
        </li>
      ))}
    </ul>
  </Section>
)
