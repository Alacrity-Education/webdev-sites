import React from 'react'
import { A, joined } from '@/components/Md'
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

/** The finished projects, by the year they ended, with a filter by type. */
export const Projects: React.FC<SectionProps> = async ({ lang, ...section }) => {
  const [all, firm] = await Promise.all([getProjects(), getFirm()])
  return (
    <Section {...section} lang={lang} wide>
      <ProjectList items={all.filter((p) => !p.apart).map((p) => words(p, lang, firm.official.url))} external={T[lang].menu.external} t={T[lang].projects} />
    </Section>
  )
}

/** One project in a section of its own. The section carries its id, so the links of the home page lead here. */
export const Single: React.FC<SectionProps & { project: string }> = async ({ project, lang, ...section }) => {
  const [all, firm] = await Promise.all([getProjects(), getFirm()])
  const found = all.find((x) => x.id === project)
  if (!found) throw new Error(`content/pages: no project "${project}"`)
  const p = words(found, lang, firm.official.url)
  const t = T[lang].projects
  const facts = [[t.client, p.client], [t.partners, p.partners], [t.funding, p.funding], p.value] as const
  return (
    <Section {...section} id={project} lang={lang}>
      <div className="p-body">
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <dl>
          {facts.map(
            ([label, value]) =>
              value && (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ),
          )}
        </dl>
        <p>
          <A href={p.href} lang={lang}>
            {p.romanian ? t.moreRomanian : t.more}
          </A>
        </p>
      </div>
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
