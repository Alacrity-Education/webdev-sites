import React from 'react'
import { joined } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to order, on navy under the barcode of the logo. Closes every page except Contact. */
export async function Order({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="order">
      <div className="wrap">
        <div>
          <h2>{joined(title)}</h2>
          <p>{joined(text)}</p>
          <p className="actions">
            <a className="btn" href={c.mail}>
              Scrieți un e-mail
            </a>
            <a className="btn btn-line" href="/contact">
              Adresă și hartă
            </a>
          </p>
        </div>
        <Phones groups={c.phones} />
      </div>
    </section>
  )
}
