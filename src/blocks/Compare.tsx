import Link from 'next/link'
import React from 'react'
import { getGroups, getMachines, groupHref } from '@/data/site'
import { cups, per } from '@/utilities/cups'
import { Section, type SectionProps } from './Section'

const PLACE = { office: 'office', horeca: 'HoReCa', acasa: 'acasă' }

/** Every machine lent for free, by group, with the least consumption. */
export const Compare = async (section: SectionProps) => {
  const [groups, machines] = await Promise.all([getGroups(), getMachines()])
  return (
    <Section {...section}>
      <table className="compare">
        <thead>
          <tr>
            <th scope="col">Model</th>
            <th scope="col">În comodat, de la</th>
            <th scope="col">Potrivit pentru</th>
          </tr>
        </thead>
        {groups
          .filter((g) => !g.href)
          .map((g) => (
            <tbody key={g.slug}>
              <tr className="compare-group">
                <th colSpan={3} scope="colgroup">
                  <Link href={groupHref(g)}>{g.title}</Link>
                </th>
              </tr>
              {machines
                .filter((m) => m.group === g.slug)
                .map((m) => (
                  <tr key={m.slug}>
                    <th scope="row">
                      <Link href={`/espresoare/${m.slug}`}>{m.name}</Link>
                    </th>
                    <td>{m.min && `${cups(m.min.n)} ${per(m.min)}`}</td>
                    <td>{m.where.map((w) => PLACE[w]).join(', ') + (m.people ? `, ${m.people}` : '')}</td>
                  </tr>
                ))}
            </tbody>
          ))}
      </table>
      <p className="note">Confirmați condițiile de comodat la telefon.</p>
    </Section>
  )
}
