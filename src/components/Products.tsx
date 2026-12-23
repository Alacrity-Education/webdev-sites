import React from 'react'
import type { Section } from '@/types'
import { A, joined } from './Md'
import { price } from './price'
import { RequestButton } from './RequestButton'

export const productId = (section: number, product: number) => `p${section + 1}-${product + 1}`

/** A price list, section by section. The request to confirm stands above it. */
export const Products: React.FC<{ from: string; partial?: boolean; sections: Section[] }> = ({ from, partial, sections }) => (
  <>
    <p className="price-note">
      <strong>Prețuri unitare fără TVA, {from}.</strong> Confirmați prețul și termenul de livrare înainte de comandă.
      {partial && ' Lista este o selecție; toate articolele sunt în oferta PDF de mai sus.'}
    </p>
    {sections.map((s, i) => (
      <section className="price-list" key={s.title}>
        <h3>{joined(s.title)}</h3>
        <ul>
          {s.products.map((p, k) => (
            <li id={productId(i, k)} key={p.name + p.code}>
              <div>
                <p className="product-name">{joined(p.name)}</p>
                {(p.code || p.note || p.source) && (
                  <p className="product-meta">
                    {p.code && <span>cod {p.code}</span>}
                    {p.note && <span>{joined(p.note)}</span>}
                    {p.source && (
                      <span>
                        preț din <A href={p.source.href}>{p.source.label}</A>, {joined(p.source.meta!)}
                      </span>
                    )}
                  </p>
                )}
              </div>
              <p className={typeof p.price === 'number' ? 'product-price' : 'product-price product-ask'}>{price(p.price)}</p>
              <RequestButton product={p} />
            </li>
          ))}
        </ul>
      </section>
    ))}
  </>
)
