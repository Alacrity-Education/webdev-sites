import Link from 'next/link'
import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { ProjectCards } from '@/components/ProjectCards'
import { categoryHref, getCategories, getProjects, hasPage } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The nine categories, each with the number of its works. */
async function CategoryIndex() {
  const [categories, all] = await Promise.all([getCategories(), getProjects()])
  return (
    <nav aria-label="Categorii de proiecte" className="index">
      <ul>
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={categoryHref(c)}>
              {c.label} <span className="count">{all.filter((p) => p.category === c.slug).length}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Chosen works on the home page, in the order of `only`. */
export async function Projects({ only, ...section }: SectionProps & { only: string[] }) {
  const all = await getProjects()
  const shown = only.map((slug) => {
    const p = all.find((x) => x.slug === slug && hasPage(x))
    if (!p) throw new Error(`content/pages: no project "${slug}"`)
    return p
  })
  return (
    <Section {...section}>
      <ProjectCards projects={shown} />
      <CategoryIndex />
      <Buttons actions={[{ label: 'Toate proiectele', href: '/proiecte' }]} />
    </Section>
  )
}

/** The whole portfolio: one section for each category, then the works that have no pictures. */
export async function Portfolio() {
  const [categories, all] = await Promise.all([getCategories(), getProjects()])
  return (
    <>
      <div className="wrap">
        <CategoryIndex />
      </div>
      {categories.map((c) => {
        const works = all.filter((p) => p.category === c.slug)
        const listed = works.filter((p) => !hasPage(p))
        return (
          <section className="band category" id={c.slug} key={c.slug}>
            <div className="wrap">
              <h2>{c.label}</h2>
              <ProjectCards projects={works.filter(hasPage)} />
              {listed.length > 0 && (
                <div className="listed">
                  <h3>Alte lucrări</h3>
                  <ul>
                    {listed.map((p) => (
                      <li key={p.slug}>
                        <span>{joined(p.title)}</span> {p.place && <span>{p.place}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )
      })}
    </>
  )
}
