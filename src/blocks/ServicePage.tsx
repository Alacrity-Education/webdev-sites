import Link from 'next/link'
import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Photo } from '@/components/Photo'
import { getGlobal, getServices } from '@/data/site'
import { PRESENTATION, word } from '@/i18n'
import type { Contact, Lang, Project, System } from '@/types'
import { Section } from './Section'
import { FactList } from './Text'

/** One service: picture and facts, order of work, the matching systems, the projects, the services beside it. */
export async function ServicePage({ service, lang }: { service: string; lang: Lang }) {
  const { groups, items } = await getServices()
  const s = items.find((i) => i.key === service)!
  const [sys, pro, c] = await Promise.all([getGlobal<{ items: System[] }>('systems'), getGlobal<{ items: Project[] }>('projects'), getGlobal<Contact>('contact')])
  const systems = sys.items.filter((x) => s.systems.includes(x.n))
  const projects = pro.items.filter((p) => p.services.includes(s.key))
  const group = groups.find((g) => g.keys.includes(s.key))!
  const phone = c.phones[0]!
  return (
    <>
      <Section lang={lang}>
        <div className="service">
          <Photo className="render" eager lang={lang} photo={s.image} />
          <div>
            <FactList items={s.facts[lang]} />
            <p className="note">{joined(word(lang, 'inForce'))}</p>
            <Buttons actions={[{ label: `${word(lang, 'call')} ${phone.value[lang]}`, href: phone.href }]} />
          </div>
        </div>
      </Section>
      {s.steps && (
        <Section lang={lang} side title={word(lang, 'steps')}>
          <ol className="steps">
            {s.steps[lang].map((t) => (
              <li key={t}>{joined(t)}</li>
            ))}
          </ol>
        </Section>
      )}
      {systems.length > 0 && (
        <Section lang={lang} side title={word(lang, 'systemsFor')}>
          <ul className="rows">
            {systems.map((x) => (
              <li key={x.n}>
                <A href={`${PRESENTATION[lang]}#s${x.n}`}>{joined(x.name[lang])}</A>
                {x.rating && <span className="rating">{joined(x.rating[lang])}</span>}
              </li>
            ))}
          </ul>
        </Section>
      )}
      {projects.length > 0 && (
        <Section lang={lang} side title={word(lang, 'worksWith')}>
          <ul className="names">
            {projects.map((p) => (
              <li key={p.name.ro}>{joined(p.name[lang])}</li>
            ))}
          </ul>
        </Section>
      )}
      <Section lang={lang} side title={word(lang, 'otherServices')} tone="pale">
        <ul className="rows">
          {group.keys
            .filter((k) => k !== s.key)
            .map((k) => items.find((i) => i.key === k)!)
            .map((o) => (
              <li key={o.key}>
                <Link href={`/${o.slug[lang]}`}>{joined(o.title[lang])}</Link>
              </li>
            ))}
        </ul>
      </Section>
    </>
  )
}
