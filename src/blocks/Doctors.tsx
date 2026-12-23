import React from 'react'
import { DoctorRow } from '@/components/DoctorRow'
import { DoctorSearch } from '@/components/DoctorSearch'
import { getDoctors, getServices } from '@/data/site'
import { Section, type SectionProps, Source } from './Section'

/** Doctors from doctors.json. `of`: only those of these services (ids in services.json); without it, the whole searchable list. */
export const DoctorsBlock: React.FC<SectionProps & { of?: string[] }> = async ({ of, ...section }) => {
  const [{ items }, { groups }] = await Promise.all([getDoctors(), getServices()])
  const services = groups.flatMap((g) => g.items)
  const ids = of?.flatMap((s) => services.find((x) => x.id === s)!.doctors)
  return (
    <Section {...section}>
      {ids ? (
        <ul className="doctors">
          {items.filter((d) => ids.includes(d.id)).map((d) => (
            <DoctorRow doctor={d} key={d.id} />
          ))}
        </ul>
      ) : (
        <DoctorSearch
          doctors={items.map((d) => ({
            ...d,
            words: [d.name, ...d.roles, ...services.filter((s) => s.doctors.includes(d.id)).map((s) => s.name)].join(' '),
          }))}
        />
      )}
      <Source>
        Programul se poate schimba. Sunați înainte de a veni.
      </Source>
    </Section>
  )
}
