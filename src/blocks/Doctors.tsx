import React from 'react'
import { DoctorRow } from '@/components/DoctorRow'
import { DoctorSearch } from '@/components/DoctorSearch'
import { A } from '@/components/Md'
import { getDoctors, getLab, getServices } from '@/data/site'
import { Section, type SectionProps, Source } from './Section'

/** Doctors from doctors.json. `of`: only those of these services (ids in services.json); without it, the whole searchable list. */
export const DoctorsBlock: React.FC<SectionProps & { of?: string[] }> = async ({ of, ...section }) => {
  const [{ items, source }, { groups }, { checked }] = await Promise.all([getDoctors(), getServices(), getLab()])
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
        Program de pe <A href={source}>pagina oficială „Medici”</A>, citită la {checked}. Pagina nu are dată: sunați înainte de a veni.
      </Source>
    </Section>
  )
}
