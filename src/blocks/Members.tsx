import React from 'react'
import { A, joined } from '@/components/Md'
import { getMembers } from '@/data/site'
import type { Member } from '@/types'
import { Section, type SectionProps } from './Section'

const Out: React.FC<{ href: string; label: string; name: string }> = ({ href, label, name }) => (
  <A href={href}>
    {label}
    <span className="sr"> {name}</span>
  </A>
)

/** One group of members: logo, what they make or represent, links. */
export async function Members({ kind, ...section }: SectionProps & { kind: Member['kind'] }) {
  return (
    <Section {...section}>
      <ul className={`members members-${kind}`}>
        {(await getMembers(kind)).map((m) => (
          <li id={`membru-${m.id}`} key={m.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" decoding="async" height={m.logo.height} loading="lazy" src={m.logo.url} width={m.logo.width} />
            <div>
              <h3>{joined(m.name)}</h3>
              <p className="sector">{joined(m.sector)}</p>
              {m.text && <p>{joined(m.text)}</p>}
              <p className="member-links">
                {m.web && <Out href={m.web} label="Site propriu" name={m.key} />}
                <Out href={m.official} label="Fișa de membru" name={m.key} />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
