import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to order: both phones and an e-mail with the questions already written. The one large red area of a page. */
export async function Order({ title = 'Comandați sau cereți o ofertă', text, product }: { title?: string; text?: string; product?: string }) {
  const c = await getGlobal<Contact>('contact')
  const body = [`Produsul: ${product ?? ''}`, 'Cantitatea:', 'Localitatea:', 'Telefonul dumneavoastră:'].join('\r\n')
  const mail = `mailto:${c.email}?subject=${encodeURIComponent('Cerere de ofertă' + (product ? `: ${product}` : ''))}&body=${encodeURIComponent(body)}`
  return (
    <section className="order" id="comanda">
      <div className="wrap order-row">
        <div>
          <h2>{joined(title)}</h2>
          <p>
            <Md>{text ?? c.order}</Md>
          </p>
        </div>
        <p className="order-phones">
          {c.phones.map((p) => (
            <A href={p.href} key={p.href}>{p.label}</A>
          ))}
        </p>
        <p>
          <A className="btn" href={mail}>Scrieți un e-mail</A>
        </p>
      </div>
    </section>
  )
}
