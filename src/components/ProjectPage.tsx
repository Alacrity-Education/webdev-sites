import { notFound } from 'next/navigation'
import React from 'react'
import { ContactBand } from '@/blocks/ContactBand'
import { Bullets } from '@/blocks/Simple'
import { getProjects, projectHref } from '@/data/site'
import { FIELDS, UI } from '@/i18n'
import type { Lang } from '@/types'
import { glue } from '@/utilities/glue'
import { FieldDrawing } from './FieldDrawing'
import { A } from './Link'

export async function ProjectPage({ lang, slug }: { lang: Lang; slug: string }) {
  const t = UI[lang]
  const all = (await getProjects()).filter((p) => p.slug)
  const i = all.findIndex((p) => p.slug![lang] === slug)
  const p = all[i]
  if (!p) notFound()
  const prev = all[(i - 1 + all.length) % all.length]!
  const next = all[(i + 1) % all.length]!
  const who = p.beneficiary[lang]
  const facts: [string, string][] = [
    [who.length > 1 ? t.beneficiaries : t.beneficiary, who.join(', ')],
  ]
  if (p.designer) facts.push([t.designer, p.designer[lang]])
  if (p.role) facts.push([t.role, p.role[lang]])
  if (p.status) facts.push([t.status, t[p.status]])
  if (p.value) facts.push([t.value, p.value[lang]])
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>{glue(p.title[lang])}</h1>
          {p.programme && <p className="lead">{p.programme[lang]}</p>}
        </div>
      </div>
      <div className="wrap project">
        <dl className="project-facts">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="stack">
          <h2>{t.scope}</h2>
          <Bullets items={p.items![lang]} />
          {p.fields.length > 0 && (
            <>
              <h2 className="project-fields-title">{t.fieldsOf}</h2>
              <ul className="project-fields">
                {p.fields.map((f) => (
                  <li key={f}>
                    <FieldDrawing field={f} />
                    <A href={`${lang === 'en' ? '/en/services' : '/servicii'}#${f}`} lang={lang}>
                      {FIELDS[lang][f]}
                    </A>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
      <nav aria-label={t.projects} className="wrap project-nav">
        <p>
          {t.prev}
          <br />
          <A href={projectHref(prev, lang)!} lang={lang}>
            {prev.title[lang]}
          </A>
        </p>
        <p>
          {t.next}
          <br />
          <A href={projectHref(next, lang)!} lang={lang}>
            {next.title[lang]}
          </A>
        </p>
        <p>
          <A className="btn btn-line" href={t.projectsHref} lang={lang}>
            {t.all}
          </A>
        </p>
      </nav>
      <ContactBand lang={lang} />
    </>
  )
}
