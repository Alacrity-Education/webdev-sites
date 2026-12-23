import React from 'react'
import { A } from '@/components/Link'
import { getGroups, getProjects, projectHref } from '@/data/site'
import { UI } from '@/i18n'
import type { Lang, Project } from '@/types'
import { Section, type SectionProps } from './Section'

const Line: React.FC<{ p: Project; lang: Lang }> = ({ p, lang }) => {
  const url = projectHref(p, lang)
  const t = UI[lang]
  const side = (p.short ?? p.value)?.[lang] ?? (p.status === 'running' ? t.runningShort : undefined)
  // The programme with its years, when it has them: "PHARE CES 2004-2006".
  const years = p.programme?.[lang].match(/^[A-Z ]+ \d{4}(-\d{4})?/)?.[0]
  const who = [p.part?.[lang], p.designer && `${t.designer}: ${p.designer[lang]}`].filter(Boolean).join(' · ')
  return (
    <li>
      <div>
        <h3>
          {url ? (
            <A href={url} lang={lang}>
              {p.title[lang]}
            </A>
          ) : (
            p.title[lang]
          )}
        </h3>
        <p>
          {p.beneficiary[lang].join(', ')}
          {years && ` · ${years}`}
        </p>
        {who && <p>{who}</p>}
      </div>
      {side && <p className="side">{side}</p>}
    </li>
  )
}

/** A few projects, for the home page. */
export const Projects: React.FC<SectionProps & { only: number[] }> = async ({ only, ...section }) => {
  const all = await getProjects()
  return (
    <Section {...section}>
      <ul className="project-list">
        {only.map((id) => (
          <Line key={id} lang={section.lang} p={all.find((p) => p.id === id)!} />
        ))}
      </ul>
    </Section>
  )
}

/** Every project, by group. */
export const AllProjects: React.FC<SectionProps> = async (section) => {
  const { lang } = section
  const [groups, all] = await Promise.all([getGroups(), getProjects()])
  return (
    <Section {...section}>
      <nav aria-label={UI[lang].groups} className="group-nav">
        <ul>
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`}>{g.title[lang]}</a>
            </li>
          ))}
        </ul>
      </nav>
      {groups.map((g) => (
        <section className="group" id={g.id} key={g.id}>
          <h2>{g.title[lang]}</h2>
          {g.text && <p className="group-text">{g.text[lang]}</p>}
          <ul className="project-list">
            {all
              .filter((p) => p.group === g.id)
              .map((p) => (
                <Line key={p.id} lang={lang} p={p} />
              ))}
          </ul>
        </section>
      ))}
    </Section>
  )
}
