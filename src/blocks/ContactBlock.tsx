import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { STRINGS } from '@/strings'
import type { Action, Contact, Lang } from '@/types'

/** Address, phones, fax, e-mail and the missing opening hours. `full` adds the buttons (contact page). */
export async function ContactBlock({ title, link, full, lang }: { title?: string; link?: Action; full?: boolean; lang: Lang }) {
  const c = await getGlobal<Contact>('contact', lang)
  const s = STRINGS[lang]
  return (
    <section className={`band${full ? ' band-first' : ''}`}>
      <div className="wrap">
        {title && <h2>{title}</h2>}
        <dl className="contact">
          <div>
            <dt>{s.phone}</dt>
            {c.phones.map((p) => (
              <dd key={p.href}>
                <a href={p.href}>{p.label}</a>
              </dd>
            ))}
          </div>
          <div>
            <dt>{s.email}</dt>
            <dd>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </dd>
          </div>
          <div>
            <dt>{s.address}</dt>
            {c.address.map((l) => (
              <dd key={l}>{joined(l)}</dd>
            ))}
          </div>
          <div>
            <dt>{s.fax}</dt>
            <dd className="nowrap">{c.fax}</dd>
          </div>
          <div>
            <dt>{s.hours}</dt>
            <dd className="gap">{s.hoursText}</dd>
          </div>
        </dl>
        {full && (
          <Buttons
            actions={[
              { label: s.write, href: c.mail },
              { label: `${s.call} ${c.phones[0]!.label}`, href: c.phones[0]!.href },
            ]}
          />
        )}
        {link && <Buttons actions={[link]} quiet />}
      </div>
    </section>
  )
}
