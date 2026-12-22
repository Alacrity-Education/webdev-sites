import React from 'react'
import { A } from '@/components/Md'
import { getLab } from '@/data/site'
import { DAYS, weekRows } from '@/hours/dates'
import { tel } from '@/utilities/phone'

export const Address: React.FC<{ lines: string[] }> = ({ lines }) =>
  lines.map((l) => (
    <span className="line" key={l}>
      {l}
    </span>
  ))

/** Front page: when samples are taken, which number to call, where. */
export const Visit: React.FC<{ note: string; more: { label: string; href: string } }> = async ({ note, more }) => {
  const { contact, collection, address } = await getLab()
  const open = weekRows(collection).filter((r) => r.open)
  return (
    <section aria-label="Program și adresă" className="visit">
      <div className="wrap">
        <dl>
          <div>
            <dt>Recoltare, {open.map((r) => `${DAYS[r.from]}–${DAYS[r.to]}`).join(', ')}</dt>
            <dd className="big">{open.map((r) => r.text).join(', ')}</dd>
          </div>
          <div>
            <dt>Telefon/fax</dt>
            <dd className="big">
              <a href={tel(contact.phone)}>{contact.phone}</a>
            </dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd className="big">{address[0]}</dd>
          </div>
          <div className="visit-more">
            <A className="btn btn-line" href={more.href}>
              {more.label}
            </A>
          </div>
        </dl>
        <p>{note}</p>
      </div>
    </section>
  )
}
