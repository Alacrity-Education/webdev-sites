import Link from 'next/link'
import React from 'react'
import { Md } from '@/components/Md'
import { BRANDS, CATEGORIES } from '@/data/catalog'
import { getMachines } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The four brands with their kinds of machines: the side list of the original site. */
export async function Brands({ claas, ...section }: SectionProps & { claas: string }) {
  const machines = await getMachines()
  return (
    <Section {...section}>
      <ul className="brands">
        {Object.entries(BRANDS).map(([id, name]) => (
          <li key={id}>
            <h3>
              <Link href={`/utilaje/${id}`}>{name}</Link>
            </h3>
            {id === 'claas' ? (
              <p>
                <Md>{claas}</Md>
              </p>
            ) : (
              <ul>
                {CATEGORIES.filter((c) => machines.some((m) => m.brand === id && m.category === c.id)).map((c) => (
                  <li key={c.id}>
                    <Link href={`/utilaje/${id}#${c.id}`}>{c.label}</Link>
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
