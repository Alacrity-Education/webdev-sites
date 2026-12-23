import Link from 'next/link'
import React from 'react'
import { getContact } from '@/data/site'

/** The dark band before the footer: how to ask for an offer. */
export async function Ask() {
  const { phones, email } = await getContact()
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>Cereți o ofertă</h2>
          <p>
            Prețul, stocul și termenul le aflați la telefon sau pe e-mail, la <a href={`mailto:${email}`}>{email}</a>. Vedeți și{' '}
            <Link href="/comenzi">ce să scrieți în comandă</Link>.
          </p>
        </div>
        <p className="actions">
          {phones.map((p) => (
            <a className="btn" href={p.href} key={p.href}>
              {p.label}
            </a>
          ))}
        </p>
      </div>
    </section>
  )
}
