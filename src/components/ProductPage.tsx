import Link from 'next/link'
import React from 'react'
import { getGlobal, getPrices, mainPrice } from '@/data/site'
import type { Contact, Group, Product } from '@/types'
import { A, joined, Md } from './Md'
import { OrderButton } from './OrderButton'
import { PriceTable } from './PriceTable'
import { ProsePart } from './ProsePart'

const UP: Record<Group, { label: string; href?: string }> = {
  cognitive: { label: 'Teste cognitive', href: '/teste#cognitive' },
  clinice: { label: 'Teste clinice', href: '/teste#clinice' },
  programe: { label: 'Programe educaționale' },
  carti: { label: 'Cărți', href: '/carti' },
}

/** A test, the educational programme or a book: price and facts beside the description, then the price of each part. */
export const ProductPage: React.FC<{ p: Product }> = async ({ p }) => {
  const [c, groups, main] = await Promise.all([getGlobal<Contact>('contact'), getPrices(), mainPrice(p)])
  const book = p.group === 'carti'
  const group = groups.find((g) => g.key === p.prices)!
  const up = UP[p.group]
  return (
    <>
      <div className="page-head wrap">
        <div>
          <p className="up">{up.href ? <Link href={up.href}>{up.label}</Link> : up.label}</p>
          <h1>{joined(p.title)}</h1>
          {p.subtitle && <p className="subtitle">{joined(p.subtitle)}</p>}
          <p className="lead">
            <Md>{p.lead}</Md>
          </p>
        </div>
      </div>
      <div className="wrap product">
        <aside aria-label="Preț și date">
          <div className="buy">
            <p className="amount">
              {main.price[2]} <span>lei cu TVA</span>
            </p>
            {!book && <p>{joined(main.name)}</p>}
            <OrderButton big item={`${group.short}: ${main.name}`} />
            <p className="small">
              Confirmați prețul la telefon <a href={c.phone.href}>{c.phone.label}</a>.
            </p>
          </div>
          <dl className="facts">
            {p.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{joined(f.value)}</dd>
              </div>
            ))}
          </dl>
        </aside>
        <div className="prose">
          {p.sections.map((s) => (
            <ProsePart key={s.title} s={s} />
          ))}
          {p.sample && (
            <p>
              <A className="btn btn-line" href={p.sample.href}>
                {p.sample.label}
              </A>
            </p>
          )}
          {p.contents && (
            <section>
              <h2>Cuprins</h2>
              <ol className="numbers">
                {p.contents.map((l) => (
                  <li key={l}>{joined(l)}</li>
                ))}
              </ol>
            </section>
          )}
          {p.buyers && (
            <section>
              <h2>Cine poate cumpăra testul</h2>
              <p>
                <Md>{p.buyers}</Md>
              </p>
              <p>
                <Link className="more" href="/licentiere">
                  Cum se acordă licența
                </Link>
              </p>
            </section>
          )}
        </div>
      </div>
      {!book && (
        <div className="band" data-tone="pale" id="preturi">
          <div className="wrap">
            <h2>Prețuri pe componente</h2>
            <p>Prețurile sunt în lei. Confirmați-le la telefon înainte de a comanda.</p>
            {group.note && (
              <p>
                <Md>{group.note}</Md>
              </p>
            )}
            <PriceTable group={group} />
          </div>
        </div>
      )}
    </>
  )
}
