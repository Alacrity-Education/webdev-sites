import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Portfolio, Programme } from '@/types'
import { Section, type SectionProps } from './Section'

const getProgrammes = async () => (await getGlobal<Portfolio>('portfolio')).programmes
const count = (p: Programme) => p.calls.reduce((n, c) => n + c.projects.length, 0)
/** "1 proiect", "2 proiecte", "26 de proiecte" */
const projects = (n: number) => (n === 1 ? '1 proiect' : `${n} ${n % 100 === 0 || n % 100 > 19 ? 'de ' : ''}proiecte`)

/** The programmes with the number of projects in each. */
export const Programmes: React.FC<SectionProps> = async (section) => (
  <Section {...section}>
    <ul className="programmes">
      {(await getProgrammes()).map((p) => (
        <li key={p.id}>
          <Link href={`/portofoliu-clienti#${p.id}`}>{joined(p.title)}</Link>
          <span>{projects(count(p))}</span>
        </li>
      ))}
    </ul>
  </Section>
)

/** Every project, one table for each call. */
export const Projects: React.FC = async () => (
  <>
    {(await getProgrammes()).map((p, i) => (
      <Section id={p.id} key={p.id} text={[p.full]} title={p.title} tone={i % 2 ? 'pale' : undefined} wide>
        {p.calls.map((call) => (
          <table className="projects" key={call.year}>
            <caption>
              Apel {call.year}: {projects(call.projects.length)}
            </caption>
            <thead>
              <tr>
                <th scope="col">Firma</th>
                <th scope="col">Proiectul</th>
                <th scope="col">Nr. proiect</th>
              </tr>
            </thead>
            <tbody>
              {call.projects.map((x) => (
                <tr key={x.no}>
                  <th scope="row">{x.firm}</th>
                  <td>{joined(x.title)}</td>
                  <td>
                    <span className="on-phone">Nr. proiect </span>
                    {x.no}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </Section>
    ))}
  </>
)
