import Link from 'next/link'
import React from 'react'
import { A } from '@/components/Md'
import { TestSearch } from '@/components/TestSearch'
import { getGlobal, getLab } from '@/data/site'
import type { TestGroup, Tests } from '@/types'
import { tel } from '@/utilities/phone'
import { count } from '@/utilities/text'
import { Missing, Section, type SectionProps, Source } from './Section'

const filled = (t: Partial<Tests>) => (t.groups ?? []).filter((g) => g.tests.length)
const total = (groups: TestGroup[]) => groups.reduce((n, g) => n + g.tests.length, 0)

/** The whole list, with search and groups. */
export const TestsBlock: React.FC<SectionProps> = async (section) => {
  const [t, { checked, contact }] = await Promise.all([getGlobal<Tests>('tests'), getLab()])
  const groups = filled(t)
  const call = <a href={tel(contact.phone)}>{contact.phone}</a>
  if (!groups.length)
    return (
      <Section {...section}>
        <Missing>lista analizelor. Întrebați la telefon, {call}.</Missing>
      </Section>
    )
  return (
    <Section {...section}>
      <TestSearch example={t.example} groups={groups} phone={contact.phone} />
      {t.footnote && <p className="after">{t.footnote}</p>}
      {t.pricesFrom || t.noPrices ? (
        <p className="after">{t.pricesFrom ? `Prețuri publicate la ${t.pricesFrom}.` : t.noPrices}</p>
      ) : (
        !groups.some((g) => g.tests.some((x) => x.price)) && (
          <div className="after">
            <Missing>prețurile. Întrebați la telefon, {call}.</Missing>
          </div>
        )
      )}
      {t.source && (
        <Source>
          Lista de pe <A href={t.source}>pagina oficială</A>, {t.updated && `actualizată la ${t.updated}, `}citită la {checked}.
        </Source>
      )}
    </Section>
  )
}

/** Front page: the search box, which opens the list, and the groups. */
export const TestsTeaser: React.FC<SectionProps & { href: string }> = async ({ href, ...section }) => {
  const t = await getGlobal<Tests>('tests')
  const groups = filled(t)
  return (
    <Section {...section}>
      <form action={href} className="search" role="search">
        <label htmlFor="t-q">Căutați o analiză</label>
        <div>
          <input id="t-q" name="q" placeholder={t.example && `de exemplu ${t.example}`} type="search" />
          <button className="btn" type="submit">
            Căutați
          </button>
        </div>
      </form>
      <ul className="groups">
        {groups.map((g) => (
          <li key={g.id}>
            <Link href={`${href}#${g.id}`}>{g.name}</Link>
            <span>{count(g.tests.length, 'analiză', 'analize')}</span>
          </li>
        ))}
        <li>
          <Link href={href}>Toată lista</Link>
          <span>{count(total(groups), 'analiză', 'analize')}</span>
        </li>
      </ul>
    </Section>
  )
}
