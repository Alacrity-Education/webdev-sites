import Link from 'next/link'
import React from 'react'
import { Picture } from '@/components/Picture'
import { BRANDS, CATEGORIES } from '@/data/catalog'
import { getMachines } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The kinds of machines as small photos; each opens its part of the full list. `photos` picks the machine shown. */
export async function WorkTypes({ photos, ...section }: SectionProps & { photos: Record<string, string> }) {
  const machines = await getMachines()
  return (
    <Section {...section}>
      <ul className="worktypes">
        {CATEGORIES.map((c) => {
          const items = machines.filter((m) => m.category === c.id)
          const brands = [...new Set(items.map((m) => BRANDS[m.brand]))]
          const shown = items.find((m) => m.slug === photos[c.id]) ?? items[0]!
          return (
            <li key={c.id}>
              <Picture media={{ ...shown.images[0]!, alt: '' }} sizes="(min-width: 60rem) 17rem, 45vw" />
              <h3>
                <Link href={`/utilaje#${c.id}`}>{c.label}</Link>
              </h3>
              <p className="muted">{brands.join(', ')}</p>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
