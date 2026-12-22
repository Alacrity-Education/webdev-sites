import React from 'react'
import { A, joined } from '@/components/Md'
import { OpenNow } from '@/components/WeekHours'
import { getLab } from '@/data/site'
import { weekInShort } from '@/hours/dates'
import type { Point } from '@/types'
import { tel } from '@/utilities/phone'

export const Address: React.FC<{ point: Point }> = ({ point }) =>
  point.address.map((l) => (
    <span className="line" key={l}>
      {joined(l)}
    </span>
  ))

/** Front page: which number to call, when to come and where. */
export const Visit: React.FC<{ more: { label: string; href: string } }> = async ({ more }) => {
  const { points, contact } = await getLab()
  const p = points[0]!
  return (
    <section aria-label="Telefon, program și adresă" className="visit">
      <div className="wrap">
        <dl>
          <div>
            <dt>Telefon</dt>
            <dd className="big">
              <a href={tel(contact.phone)}>{contact.phone}</a>
            </dd>
          </div>
          {contact.mobile && (
            <div>
              <dt>Mobil</dt>
              <dd className="big">
                <a href={tel(contact.mobile)}>{contact.mobile}</a>
              </dd>
            </div>
          )}
          {p.services.map(
            ({ label, hours, unknown }) =>
              hours && (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <span className="big">{joined(weekInShort(hours, unknown))}</span>
                    <OpenNow hours={hours} unknown={unknown} />
                  </dd>
                </div>
              ),
          )}
          <div>
            <dt>Adresă</dt>
            <dd>
              <Address point={p} />
              <A href={more.href}>{more.label}</A>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
