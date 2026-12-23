import Link from 'next/link'
import React from 'react'
import { Price, TestSearch } from '@/components/TestSearch'
import { getGlobal, getLab } from '@/data/site'
import type { Tests } from '@/types'
import { Section, type SectionProps } from './Section'

/** The whole list, with search and letters. */
export const TestsBlock: React.FC<SectionProps> = async (section) => {
  const [t, { contact }] = await Promise.all([getGlobal<Tests>('tests'), getLab()])
  return (
    <Section {...section}>
      <TestSearch example={t.example} groups={t.groups} phone={contact.phone} />
    </Section>
  )
}

/** Front page: the search box, which opens the list, the letters, and a few prices from the same list. */
export const TestsTeaser: React.FC<SectionProps & { href: string }> = async ({ href, title, ...section }) => {
  const [t, { contact }] = await Promise.all([getGlobal<Tests>('tests'), getLab()])
  const all = t.groups.flatMap((g) => g.tests)
  const shown = t.shown.map((name) => {
    const found = all.find((x) => x.name === name)
    if (!found) throw new Error(`content/globals/tests.json: "${name}" in "shown" is not in the list`)
    return found
  })
  return (
    <Section {...section}>
      <div className="split split-top">
        <div>
          <h2>{title}</h2>
          <form action={href} className="search" role="search">
            <label htmlFor="t-q">Numele analizei</label>
            <div>
              <input id="t-q" name="q" placeholder={`de exemplu ${t.example}`} type="search" />
              <button className="btn" type="submit">
                Căutați
              </button>
            </div>
          </form>
          <nav aria-label="Analize după literă">
            <ul className="letters">
              {t.groups.map((g) => (
                <li key={g.id}>
                  <Link href={`${href}#${g.id}`}>{g.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div>
          <h3>Prețuri din lista de la {t.list}</h3>
          <ul className="rows rows-one">
            {shown.map((x) => (
              <li key={x.name}>
                <span>{x.name}</span>
                <Price phone={contact.phone} test={x} />
              </li>
            ))}
          </ul>
          <p className="after">Prețurile s-au putut schimba, sunați înainte să veniți.</p>
        </div>
      </div>
    </Section>
  )
}
