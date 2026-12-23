import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { categoryHref, getCategories } from '@/data/site'
import { Section, type SectionProps } from './Section'

type Group = { title: string; picture: string; categories: string[] }

/** The categories grouped by the work to be done, with one product picture for each group. */
export const Uses = async ({ groups, ...section }: SectionProps & { groups: Group[] }) => {
  const cats = await getCategories()
  const find = (slug: string) => {
    const c = cats.find((x) => x.slug === slug)
    if (!c) throw new Error(`content/pages: no category "${slug}"`)
    return c
  }
  const missing = cats.filter((c) => !groups.some((g) => g.categories.includes(c.slug)))
  if (missing.length) throw new Error(`content/pages: categories in no group: ${missing.map((c) => c.slug).join(', ')}`)
  return (
    <Section {...section}>
      <ul className="uses">
        {groups.map((g) => (
          <li key={g.title}>
            <div className="uses-picture">
              <Picture media={{ ...find(g.picture).shelf, alt: '' }} />
            </div>
            <div>
              <h3>{joined(g.title)}</h3>
              <ul>
                {g.categories.map(find).map((c) => (
                  <li key={c.slug}>
                    <A href={categoryHref(c)}>{joined(c.title)}</A>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
      <p>
        <A href="/produse">Toate produsele, cu căutare</A>
      </p>
    </Section>
  )
}
