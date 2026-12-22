import React from 'react'
import { Md, Phone } from '@/components/Md'
import { getLab } from '@/data/site'
import { type Lang, UI } from '@/i18n'
import { joined } from '@/utilities/text'

/** Front page: when to come to the laboratory, where, and which number to call. */
export const Visit: React.FC<{ note: string; lang: Lang }> = async ({ note, lang }) => {
  const { points, contact } = await getLab(lang)
  const p = points[0]!
  const ui = UI[lang]
  return (
    <section aria-label={ui.hoursAndAddress} className="visit">
      <div className="wrap">
        <dl>
          {p.hours!.slice(1).map((h) => {
            const [days, time] = h.time.split(/ (?=\d)/)
            return (
              <div key={h.label}>
                <dt>{h.label}</dt>
                <dd>
                  <span className="big">{joined(time!)}</span>
                  {days}
                </dd>
              </div>
            )
          })}
          <div>
            <dt>{ui.phone.split('-')[0]}</dt>
            <dd>
              <Phone className="big">{contact.phone}</Phone>
              <Phone>{contact.mobile}</Phone>
            </dd>
          </div>
          <div>
            <dt>{ui.address}</dt>
            <dd>
              {p.address.map((l) => (
                <span className="line" key={l}>
                  {joined(l)}
                </span>
              ))}
            </dd>
          </div>
        </dl>
        <p>
          <Md lang={lang}>{note}</Md>
        </p>
      </div>
    </section>
  )
}
