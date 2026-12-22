import React from 'react'
import { MapFrame } from '@/components/MapFrame'
import { A } from '@/components/Md'
import { getContact } from '@/data/site'
import { T } from '@/i18n'
import type { Lang } from '@/types'

/** Address, phone, e-mail and company data beside the map. */
export async function ContactBlock({ lang, title, labels }: { lang: Lang; title: string; labels: { person: string; seat: string; seatNote: string; register: string; vat: string; map: string } }) {
  const [c, t] = [await getContact(), T[lang]]
  return (
    <section className="band">
      <div className="wrap contact">
        <div>
          <h2>{title}</h2>
          <dl className="facts">
            <div>
              <dt>{t.workplace}</dt>
              <dd>
                {c.address.map((l) => (
                  <span className="line" key={l}>
                    {l}
                  </span>
                ))}
                <A href={c.mapLink} lang={lang}>
                  {labels.map}
                </A>
              </dd>
            </div>
            <div>
              <dt>{t.phone}</dt>
              <dd>
                <a href={c.phone.href}>{c.phone.label}</a>
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </dd>
            </div>
            <div>
              <dt>{labels.person}</dt>
              <dd>{c.person}</dd>
            </div>
            <div>
              <dt>{labels.seat}</dt>
              <dd>
                {c.seat}
                <span className="line muted">{labels.seatNote}</span>
              </dd>
            </div>
            <div>
              <dt>{labels.register}</dt>
              <dd>{c.register}</dd>
            </div>
            <div>
              <dt>{labels.vat}</dt>
              <dd>{c.vat}</dd>
            </div>
          </dl>
        </div>
        <MapFrame label={t.map} note={t.mapNote} src={c.mapEmbed} title={t.mapTitle} />
      </div>
    </section>
  )
}
