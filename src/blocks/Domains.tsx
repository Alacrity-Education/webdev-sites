import React from 'react'
import { joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Lang } from '@/types'
import { Section, type SectionProps } from './Section'

type Domain = { code: string; ro: string; en: string; check: boolean; expert: boolean }

/** Domains in which projects are checked and technical expertise is given. The marks are words for screen readers. */
export async function Domains({ head, note, lang, ...section }: SectionProps & { head: string[]; note?: string; lang: Lang }) {
  const { list } = await getGlobal<{ list: Domain[] }>('domains')
  const mark = (on: boolean) => (
    <td>
      <span aria-hidden="true" className={on ? 'dot' : 'no-dot'} />
      <span className="sr">{on ? (lang === 'ro' ? 'da' : 'yes') : lang === 'ro' ? 'nu' : 'no'}</span>
    </td>
  )
  return (
    <Section {...section}>
      <table className="domains">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {list.map((d) => (
            <tr key={d.code}>
              <td>{d.code}</td>
              <th scope="row">{joined(d[lang])}</th>
              {mark(d.check)}
              {mark(d.expert)}
            </tr>
          ))}
        </tbody>
      </table>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}
