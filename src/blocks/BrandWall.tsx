import React from 'react'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The brand logos the company shows on its own site, each leading to that brand's products. */
export async function BrandWall(section: SectionProps) {
  const { items } = await getGlobal<{ items: { label: string; href: string; logo: Media }[] }>('brands')
  return (
    <Section {...section}>
      <ul className="wall">
        {items.map((b) => (
          <li key={b.label}>
            <A href={b.href}>
              <Picture media={{ ...b.logo, alt: b.label }} />
            </A>
          </li>
        ))}
      </ul>
    </Section>
  )
}
