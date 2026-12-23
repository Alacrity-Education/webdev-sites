import Link from 'next/link'
import React from 'react'
import { CategoryIcon } from '@/components/CategoryIcon'
import { getCategories } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The five red circles, the way visitors of the original site choose their equipment. */
export async function Categories(section: SectionProps) {
  const categories = await getCategories()
  return (
    <Section {...section}>
      <ul className="circles">
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/echipamente/${c.slug}`}>
              <CategoryIcon slug={c.slug} />
              <span>
                <strong>{c.label}</strong>
                <span className="muted">{c.short}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
