import Link from 'next/link'
import React from 'react'
import { A } from '@/components/Md'
import { TestSearch } from '@/components/TestSearch'
import { getGlobal, getLab } from '@/data/site'
import type { Tests } from '@/types'
import { count } from '@/utilities/text'
import { Section, type SectionProps, Source } from './Section'

const total = (t: Tests) => t.groups.reduce((n, g) => n + g.tests.length, 0)

/** The whole list, with search and groups. */
export const TestsBlock: React.FC<SectionProps> = async (section) => {
  const [t, { checked, contact }] = await Promise.all([getGlobal<Tests>('tests'), getLab()])
  return (
    <Section {...section}>
      <TestSearch example={t.example} groups={t.groups} phone={contact.phone} />
      {t.footnote && <p className="after">{t.footnote}</p>}
      <p className="after">{t.pricesFrom ? `Prețuri publicate la ${t.pricesFrom}.` : t.noPrices}</p>
      <Source>
        Lista de pe <A href={t.source}>pagina oficială</A>, citită la {checked}.
      </Source>
    </Section>
  )
}

/** Front page: the search box, which opens the list, and the groups. */
export const TestsTeaser: React.FC<SectionProps & { href: string }> = async ({ href, ...section }) => {
  const t = await getGlobal<Tests>('tests')
  return (
    <Section {...section}>
      <form action={href} className="search" role="search">
        <label htmlFor="t-q">Căutați o analiză</label>
        <div>
          <input id="t-q" name="q" placeholder={`de exemplu ${t.example}`} type="search" />
          <button className="btn" type="submit">
            Căutați
          </button>
        </div>
      </form>
      <ul className="groups">
        {t.groups.map((g) => (
          <li key={g.id}>
            <Link href={`${href}#${g.id}`}>{g.name}</Link>
            <span>{count(g.tests.length, 'analiză', 'analize')}</span>
          </li>
        ))}
        <li>
          <Link href={href}>Toată lista</Link>
          <span>{count(total(t), 'analiză', 'analize')}</span>
        </li>
      </ul>
    </Section>
  )
}
