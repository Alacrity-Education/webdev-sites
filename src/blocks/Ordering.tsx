import React from 'react'
import { CountyFinder } from '@/components/CountyFinder'
import { A, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** How to order: with an account, or through the representative of the county. */
export async function Ordering({ table, ...section }: SectionProps & { table?: boolean }) {
  const c = await getGlobal<Contact>('contact')
  const reps = [...new Set(c.counties.map((x) => x.rep))].map((rep) => {
    const own = c.counties.filter((x) => x.rep === rep)
    return { rep, role: own[0]!.role, page: own[0]!.page, area: own.map((x) => x.county).join(', ') }
  })
  return (
    <Section {...section}>
      <div className="ordering">
        <ol className="steps">
          <li>
            <h3>Aveți cont</h3>
            <p>
              Comandați online, cu utilizatorul și parola primite de la Romservice: <A href={c.login}>Acces membri</A>.
            </p>
          </li>
          <li>
            <h3>Nu aveți încă un cont</h3>
            <p>Datele de acces se primesc de la un reprezentant Romservice. Alegeți județul în care lucrați și îl găsiți.</p>
          </li>
          <li>
            <h3>Vreți să vorbiți cu sediul central</h3>
            <p>
              <Md>{`Sunați la [${c.phone}](${c.phoneHref}) sau scrieți la [${c.email}](mailto:${c.email}).`}</Md>
            </p>
          </li>
        </ol>
        <CountyFinder counties={c.counties} phone={c.phone} />
      </div>
      {table && (
        <dl className="facts">
          {reps.map((r) => (
            <div key={r.rep}>
              <dt>{r.rep}</dt>
              <dd>
                {r.role}: {r.area}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </Section>
  )
}
