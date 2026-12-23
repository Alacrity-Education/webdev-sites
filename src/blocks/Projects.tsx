import React from 'react'
import { joined } from '@/components/Md'
import { getFirm, getProjects } from '@/data/site'
import { type Lang, T } from '@/i18n'
import type { Project } from '@/types'
import { ProjectList } from './ProjectList'
import { Section, type SectionProps } from './Section'

const words = (p: Project, lang: Lang, site: string) => ({
  id: p.id,
  kind: p.kind,
  end: p.end,
  title: joined(p.title[lang]),
  client: joined(p.client[lang]),
  period: joined(p.period[lang]),
  text: joined(p.text[lang]),
  partners: p.partners,
  funding: p.funding && joined(p.funding[lang]),
  /** The label as the project page has it, and the amount: "Valoarea estimată (fără TVA)", "980.000 lei". */
  value: p.value ? (p.value[lang].split(': ').map(joined) as [string, string]) : (['', undefined] as const),
  href: site.replace(/\/$/, '') + ((lang === 'en' && p.pathEn) || p.path),
  /** An English page that can only link to the Romanian one says so. */
  romanian: lang === 'en' && !p.pathEn,
})
export type ProjectWords = ReturnType<typeof words>

/** Every project, by the year it ended, with a filter by type. */
export const Projects: React.FC<SectionProps> = async ({ lang, ...section }) => {
  const [all, firm] = await Promise.all([getProjects(), getFirm()])
  return (
    <Section {...section} lang={lang} wide>
      <ProjectList items={all.map((p) => words(p, lang, firm.official.url))} external={T[lang].menu.external} t={T[lang].projects} />
    </Section>
  )
}

/** Home page: a few projects by id, on the red line that ends in the dot of the logo. */
export const Picked: React.FC<SectionProps & { ids: string[] }> = async ({ ids, lang, ...section }) => {
  const all = await getProjects()
  return (
    <Section {...section} lang={lang}>
      <ol className="line">
        {ids.map((id) => {
          const p = all.find((x) => x.id === id)
          if (!p) throw new Error(`content/pages: no project "${id}"`)
          return (
            <li key={id}>
              <p className="date">{joined(p.period[lang])}</p>
              <h3>
                <a href={`${lang === 'en' ? '/en/portfolio' : '/portofoliu'}#${id}`}>{joined(p.title[lang])}</a>
              </h3>
              <p>{joined(p.client[lang])}</p>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
