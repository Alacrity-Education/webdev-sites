import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Product } from '@/types'
import { Section, type SectionProps } from './Section'

/** Items of the company's shop. Orders go through the company, so there is no cart. */
export const Products: React.FC<SectionProps & { items: Product[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="products">
      {items.map((p) => (
        <li id={`p${p.id}`} key={p.id}>
          {p.image ? (
            <Picture className="product-image" media={p.image} />
          ) : (
            <span aria-hidden="true" className="product-image product-none">
              <svg height="72" viewBox="0 0 48 72" width="48">
                <path d="M2 2h44v68H2zM17 2v68M32 2v68M2 25h44M2 47h44" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </span>
          )}
          <div className="product-body">
            <h3>{joined(p.name)}</h3>
            {p.text && (
              <p>
                <Md>{p.text}</Md>
              </p>
            )}
            {p.specs && (
              <ul className="bullets">
                {p.specs.map((s) => (
                  <li key={s}>
                    <Md>{s}</Md>
                  </li>
                ))}
              </ul>
            )}
            <p className="product-links">
              <A href={p.href}>
                Vedeți în magazin<span className="sr">: {p.name}</span>
              </A>
              {p.sheet && (
                <A href={p.sheet}>
                  Fișa tehnică (PDF)<span className="sr">: {p.name}</span>
                </A>
              )}
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
