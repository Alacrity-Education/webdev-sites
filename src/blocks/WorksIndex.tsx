import Link from 'next/link'
import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Action, Works } from '@/types'
import { Section, type SectionProps } from './Section'

/** Home: three works with a photo, the others by name. */
export const WorksIndex: React.FC<SectionProps & { actions?: Action[] }> = async ({ actions, ...section }) => {
  const { works } = await getGlobal<Works>('works')
  const shown = ['pavilion-expozitional', 'camera-de-comert', 'complex-tomis'].map((id) => works.find((w) => w.id === id)!)
  return (
    <Section {...section}>
      <ul className="cards">
        {shown.map((w) => (
          <li key={w.id}>
            <Link href={`/portofoliu#${w.id}`}>
              <Picture media={w.cover} />
              <h3>{joined(w.name)}</h3>
            </Link>
            <p>{joined(w.place)}</p>
          </li>
        ))}
      </ul>
      <ul className="rows rows-3">
        {works
          .filter((w) => !shown.includes(w))
          .map((w) => (
            <li key={w.id}>
              <Link href={`/portofoliu#${w.id}`}>{joined(w.name)}</Link>
              <span>{joined(w.place)}</span>
            </li>
          ))}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}
