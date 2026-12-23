import Link from 'next/link'
import React from 'react'
import { ContactBand } from '@/blocks/ContactBand'
import { Section } from '@/blocks/Section'
import { categoryHref, getCategories, getProjects, hasPage } from '@/data/site'
import type { Project } from '@/types'
import { PageHead } from './PageHead'
import { Photos } from './Photos'
import { ProjectCards } from './ProjectCards'

/** A strip of facts, the pictures, then other works of the same category. */
export async function ProjectPage({ project: p }: { project: Project }) {
  const category = (await getCategories()).find((c) => c.slug === p.category)!
  const others = (await getProjects()).filter((o) => o.category === p.category && o.id !== p.id && hasPage(o)).slice(0, 3)
  const facts: [string, React.ReactNode][] = [
    ['Categorie', <Link href={categoryHref(category)} key="c">{category.label}</Link>],
    ['Loc', p.place],
    ...(p.levels ? ([['Regim de înălțime', p.levels]] as [string, React.ReactNode][]) : []),
    ...(p.document ? ([['Document', p.document]] as [string, React.ReactNode][]) : []),
    ['Imagini', p.kind],
    ['An, suprafață', <span className="todo" key="t">de completat</span>],
  ]
  return (
    <>
      <PageHead title={p.title} parents={[{ label: 'Proiecte', href: '/proiecte' }, { label: category.label, href: categoryHref(category) }]} />
      <div className="wrap last">
        <dl className="facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Photos images={p.images!} />
      </div>
      {others.length > 0 && (
        <Section title={`${category.label}: alte lucrări`} tone="pale">
          <ProjectCards projects={others} />
        </Section>
      )}
      <ContactBand />
    </>
  )
}
