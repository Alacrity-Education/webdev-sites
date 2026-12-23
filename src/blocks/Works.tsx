import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { RECOMMENDATIONS, word } from '@/i18n'
import type { Action, Lang, Letter, Project } from '@/types'
import { Section, type SectionProps } from './Section'
import { Quote } from './Text'

/** Front page: a few projects, and one sentence from a recommendation letter. */
export const Works: React.FC<SectionProps & { names: string[]; note: string; action: Action; quote: string; by: string; link: Action }> = ({ names, note, action, quote, by, link, ...section }) => (
  <Section {...section}>
    <div className="works">
      <div>
        <ul className="names">
          {names.map((n) => (
            <li key={n}>{joined(n)}</li>
          ))}
        </ul>
        <p className="note">{joined(note)}</p>
        <Buttons actions={[action]} />
      </div>
      <Quote by={by} quote={quote}>
        <p>
          <A href={link.href}>{link.label}</A>
        </p>
      </Quote>
    </div>
  </Section>
)

/** Every project of the portfolio, in the company's order. */
export async function Projects({ lang }: { lang: Lang }) {
  const { items } = await getGlobal<{ items: Project[] }>('projects')
  return (
    <Section lang={lang}>
      <table className="list-table">
        <thead>
          <tr>
            <th scope="col">{word(lang, 'building2')}</th>
            <th scope="col">{word(lang, 'works')}</th>
          </tr>
        </thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.name.ro}>
              <th scope="row">{joined(p.name[lang])}</th>
              <td>
                {p.works.length ? (
                  <ul>
                    {p.works.map((w) => (
                      <li key={w.ro}>{joined(w[lang])}</li>
                    ))}
                  </ul>
                ) : (
                  word(lang, 'onRequest')
                )}
                {p.letter && (
                  <p>
                    <A href={`${RECOMMENDATIONS[lang]}#${p.letter}`}>{word(lang, 'letter')}</A>
                  </p>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
}

export async function Letters({ lang }: { lang: Lang }) {
  const { items } = await getGlobal<{ items: Letter[] }>('letters')
  return (
    <Section lang={lang}>
      <ul className="letters">
        {items.map((l) => (
          <li id={l.id} key={l.id}>
            <h2>{l.company}</h2>
            {l.text && <p>{joined(l.text[lang])}</p>}
            {l.period && <p className="note">{joined(l.period[lang])}</p>}
            {l.href && (
              <p>
                <A href={l.href}>
                  {word(lang, 'readLetter')} <span className="sr">{l.company}</span> ({l.kind![lang]})
                </A>
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export const Videos: React.FC<{ lang: Lang; items: { title: string; text: string; href: string }[] }> = ({ lang, items }) => (
  <Section lang={lang}>
    <ul className="letters">
      {items.map((v) => (
        <li key={v.href}>
          <h2>{joined(v.title)}</h2>
          <p>{joined(v.text)}</p>
          <p>
            <A href={v.href}>
              {word(lang, 'watch')}
              <span className="sr">: {v.title}</span>
            </A>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
