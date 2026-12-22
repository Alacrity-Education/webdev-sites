import Link from 'next/link'
import React from 'react'
import { TestSearch } from '@/components/TestSearch'
import { getLab, getTests } from '@/data/site'
import { pathOf, UI } from '@/i18n'
import { Section, type SectionProps } from './Section'

/** The whole list, with search, groups and the insurance filter. */
export const TestsBlock: React.FC<SectionProps> = async (section) => {
  const [t, { contact }] = await Promise.all([getTests(section.lang), getLab(section.lang)])
  return (
    <Section {...section}>
      <TestSearch example={t.example} groups={t.groups} lang={section.lang} phone={contact.phone} />
    </Section>
  )
}

/** Front page: the search box, which opens the list, and the groups. */
export const TestsTeaser: React.FC<SectionProps> = async (section) => {
  const t = await getTests(section.lang)
  const ui = UI[section.lang]
  const href = pathOf('tests', section.lang)
  return (
    <Section {...section}>
      <form action={href} className="search" role="search">
        <label htmlFor="t-q">{ui.search}</label>
        <div>
          <input id="t-q" name="q" placeholder={`${ui.example} ${t.example}`} type="search" />
          <button className="btn" type="submit">
            {ui.searchButton}
          </button>
        </div>
      </form>
      <ul className="groups">
        {t.groups.map((g) => (
          <li key={g.id}>
            <Link href={`${href}#${g.id}`}>{g.name}</Link>
            <span>{ui.count(g.tests.length)}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
