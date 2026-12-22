import Link from 'next/link'
import React from 'react'
import { Buttons } from '@/components/Md'
import { getCounties, getMembers } from '@/data/site'
import type { Action } from '@/types'
import { count } from '@/utilities/text'
import { Section, type SectionProps } from './Section'

/** Home page: the two ways to find help, by county among the members or in the catalogue. */
export async function Finder({
  catalogTitle,
  catalogText,
  catalogAction,
  ...section
}: SectionProps & { catalogTitle: string; catalogText: string; catalogAction: Action }) {
  const [counties, members] = await Promise.all([getCounties(), getMembers()])
  return (
    <Section {...section}>
      <div className="finder">
        <div>
          <ul className="chips">
            {counties.map(([c, n]) => (
              <li key={c}>
                <Link href={`/membrii-fonss?judet=${encodeURIComponent(c)}`}>
                  {c} <span aria-hidden="true">{n}</span>
                  <span className="sr">({count(n, 'membru', 'membri')})</span>
                </Link>
              </li>
            ))}
          </ul>
          <Buttons actions={[{ label: `Vezi toți cei ${members.length} de membri`, href: '/membrii-fonss' }]} />
        </div>
        <div className="finder-catalog">
          <h3>{catalogTitle}</h3>
          <p>{catalogText}</p>
          <Buttons actions={[catalogAction]} />
        </div>
      </div>
    </Section>
  )
}
