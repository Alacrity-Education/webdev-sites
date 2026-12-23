import Link from 'next/link'
import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { OrderList } from '@/components/OrderList'
import { PriceTable } from '@/components/PriceTable'
import { ProductList } from '@/components/ProductList'
import { ProsePart } from '@/components/ProsePart'
import { Sheet } from '@/components/Sheet'
import { getGlobal, getPrices } from '@/data/site'
import type { Block, Contact } from '@/types'

const MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Strada Dornei 21, 400171 Cluj-Napoca')

const Title: React.FC<{ b: Block }> = ({ b }) => (b.title ? <h2>{b.title}</h2> : null)

const Render = async ({ block: b, c }: { block: Block; c: Contact }) => {
  switch (b.blockType) {
    case 'sheet':
      return (
        <>
          <Title b={b} />
          <Sheet />
          <p className="small muted">Cercurile pline arată vârstele cărora li se adresează instrumentul; la testul d2, vârstele din etalonul românesc.</p>
        </>
      )
    case 'products':
      return (
        <>
          <Title b={b} />
          {b.text && (
            <p>
              <Md>{b.text}</Md>
            </p>
          )}
          <ProductList group={b.group} level={b.title ? 3 : 2} />
        </>
      )
    case 'news':
      return (
        <>
          <Title b={b} />
          <ul className="news">
            {b.items.map((i) => (
              <li key={i.href}>
                <span>{joined(i.date)}</span>
                <Link href={i.href}>{joined(i.label)}</Link>
              </li>
            ))}
          </ul>
        </>
      )
    case 'steps':
      return (
        <>
          <Title b={b} />
          <ol className="steps">
            {b.items.map((i) => (
              <li key={i.title}>
                <h3>{i.title}</h3>
                <p>
                  <Md>{i.text}</Md>
                </p>
              </li>
            ))}
          </ol>
          {b.link && (
            <p>
              <A className="more" href={b.link.href}>
                {b.link.label}
              </A>
            </p>
          )}
        </>
      )
    case 'columns':
      return (
        <div className="columns">
          {b.columns.map((s) => (
            <ProsePart key={s.title} s={s} />
          ))}
        </div>
      )
    case 'prose':
      return (
        <div className="prose">
          {b.sections.map((s) => (
            <ProsePart key={s.title} s={s} />
          ))}
        </div>
      )
    case 'prices': {
      const groups = await getPrices()
      return (
        <div className="price-list">
          <nav aria-label="Pe această pagină">
            <ul>
              {groups.map((g) => (
                <li key={g.key}>
                  <a href={`#${g.key}`}>{g.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            {groups.map((g) => (
              <section id={g.key} key={g.key}>
                <h2>{g.title}</h2>
                {g.note && (
                  <p>
                    <Md>{g.note}</Md>
                  </p>
                )}
                <PriceTable group={g} />
                {g.href && (
                  <p>
                    <Link className="more" href={g.href}>
                      {g.key === 'carti' ? 'Despre fiecare carte' : g.key === 'da-poti' ? 'Despre program' : 'Despre test'}
                    </Link>
                  </p>
                )}
              </section>
            ))}
          </div>
        </div>
      )
    }
    case 'order': {
      const f = await getGlobal<{ company: string[]; person: string[] }>('order')
      return (
        <>
          <Title b={b} />
          <OrderList company={f.company} email={c.email} person={f.person} />
        </>
      )
    }
    case 'contact':
      return (
        <div className="columns">
          <section>
            <h2>Telefon și e-mail</h2>
            <p>
              <a className="big" href={c.phone.href}>
                {c.phone.label}
              </a>
            </p>
            <p>
              <a className="big" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
            <p>Fax: {c.fax}</p>
          </section>
          <section>
            <h2>Adresa</h2>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              <A href={MAP}>Căutați adresa pe hartă</A>
            </p>
          </section>
          <section>
            <h2>Program</h2>
            <p className="placeholder">
              <strong>De completat:</strong> programul de lucru. Sunați înainte de a veni.
            </p>
          </section>
          <section>
            <h2>Conturi</h2>
            {c.accounts.map((a) => (
              <p key={a.iban}>
                {a.bank}
                <br />
                <span className="iban">{a.iban}</span>
              </p>
            ))}
          </section>
          <section>
            <h2>Date de identificare</h2>
            <p>{c.name}</p>
            <p>Registrul Comerțului: {c.registration}</p>
            <p>Cod fiscal: {c.cui}</p>
            <p>Sediul: {joined(c.office.join(', '))}</p>
          </section>
          <section>
            <h2>Noutăți</h2>
            <p>
              <A href="https://rtscluj.ro/">Abonare la noutăți, pe rtscluj.ro</A>
            </p>
            <p>
              <A href="https://www.facebook.com/rtscluj">RTS pe Facebook</A>
            </p>
          </section>
        </div>
      )
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const c = await getGlobal<Contact>('contact')
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} data-tone={b.tone} id={b.id} key={i}>
      <div className="wrap">
        <Render block={b} c={c} />
      </div>
    </div>
  ))
}
