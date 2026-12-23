import Link from 'next/link'
import React from 'react'
import { Hours } from '@/components/Hours'
import { doctorHref, doctorsOf, getClinic, getSpecialties, specialtyHref } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** `short`: names and doctors only, for the front page. */
export const SpecialtiesBlock: React.FC<SectionProps & { short?: boolean }> = async ({ short, ...section }) => {
  const { contact } = await getClinic()
  const items = await Promise.all((await getSpecialties()).map(async (s) => ({ ...s, href: specialtyHref(s), people: await doctorsOf(s) })))
  if (short)
    return (
      <Section {...section}>
        <ul className="spec-grid">
          {items.map((s) => (
            <li key={s.id}>
              <Link href={s.href}>{s.name}</Link>
            </li>
          ))}
        </ul>
      </Section>
    )
  return (
    <Section {...section}>
      <ul className="spec-list">
        {items.map((s) => (
          <li id={s.id} key={s.id}>
            <div className="stack">
              <h2>{s.href.includes('#') ? s.name : <Link href={s.href}>{s.name}</Link>}</h2>
              {s.text && <p>{s.text}</p>}
              {!s.people.length && (
                <p>
                  Pentru medic și program, sunați la <a href={tel(contact.phone)}>{contact.phone}</a>.
                </p>
              )}
              {!s.href.includes('#') && (
                <p>
                  <Link href={s.href}>{s.id === 'laborator' ? 'Program, pregătire și prețuri' : 'Program și prețuri'}</Link>
                </p>
              )}
              {!s.page && s.prices && (
                <p>
                  <Link href={`/preturi#${s.id}`}>Prețuri {s.name.toLowerCase()}</Link>
                </p>
              )}
            </div>
            {!!s.people.length && (
              <ul className="spec-people">
                {s.people.map((d) => (
                  <li key={d.id}>
                    <Link href={doctorHref(d)}>{d.name}</Link>
                    <span className="muted">{d.role}</span>
                    {!s.page && s.id !== 'laborator' && s.id !== 'medicina-interna' && d.days && <Hours days={d.days} />}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}
