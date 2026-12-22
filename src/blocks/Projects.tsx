import Link from 'next/link'
import React from 'react'
import { ProjectCards } from '@/components/ProjectCards'
import { CATEGORIES, getProjects, KINDS } from '@/data/site'
import { Section, type SectionProps } from './Section'

/**
 * Cards of the portfolio. `group` is the address of a group ("/proiecte/design-interior") or
 * "/proiecte" for all; `only` picks projects by their slug, in that order.
 */
export async function Projects({ group = '/proiecte', only, filter, ...section }: SectionProps & { group?: string; only?: string[]; filter?: boolean }) {
  const all = await getProjects()
  const sets = [{ label: 'Toate', href: '/proiecte', in: () => true }, ...KINDS, ...CATEGORIES]
  const inside = (href: string) => all.filter(sets.find((s) => s.href === href)!.in)
  const shown = only
    ? only.map((slug) => {
        const p = all.find((x) => x.slug === slug)
        if (!p) throw new Error(`content/pages: no project "${slug}"`)
        return p
      })
    : inside(group)
  const row = (label: string, items: { label: string; href: string }[]) => (
    <nav aria-label={label} className="filter">
      <ul>
        {items.map((s) => (
          <li key={s.href}>
            <Link aria-current={!only && s.href === group ? 'page' : !only && s.href !== '/proiecte' && group.startsWith(s.href) ? 'true' : undefined} href={s.href}>
              {s.label} <span className="filter-count">{inside(s.href).length}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
  return (
    <Section {...section}>
      {filter && (
        <div className="filters">
          {row('Tipuri de proiecte', [sets[0]!, ...KINDS])}
          {group.startsWith('/proiecte/arhitectura') && row('Categorii de arhitectură', CATEGORIES)}
        </div>
      )}
      <ProjectCards heading={section.title ? 'h3' : 'h2'} projects={shown} />
    </Section>
  )
}
