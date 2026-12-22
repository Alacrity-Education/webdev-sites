import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getProducts } from '@/data/site'
import { offerHref } from '@/utilities/offer'
import { Section, type SectionProps } from './Section'

/** The products of one category, from content/products. Each has an #address, used by the search on /produse. */
export const Products: React.FC<SectionProps & { category: string }> = async ({ category, ...section }) => {
  const products = (await getProducts()).filter((p) => p.category === category)
  if (!products.length) throw new Error(`content/products: no product in "${category}"`)
  return (
    <Section {...section}>
      <ul className="products">
        {products.map((p) => (
          <li className="product" id={p.slug} key={p.slug}>
            <Picture media={p.image} />
            <div>
              <h3>{joined(p.name)}</h3>
              <p>{joined(p.text)}</p>
              <dl>
                <div>
                  <dt>Cod produs</dt>
                  <dd>{p.code}</dd>
                </div>
                {p.maker && (
                  <div>
                    <dt>La producător</dt>
                    <dd lang="en">{p.maker}</dd>
                  </div>
                )}
                {p.rows.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{joined(r.value)}</dd>
                  </div>
                ))}
              </dl>
              {p.note && (
                <p className="product-note">
                  <Md>{p.note}</Md>
                </p>
              )}
              <ul className="product-links">
                <li>
                  <a href={offerHref(p)}>
                    Cereți ofertă<span className="sr">: {p.name}</span>
                  </a>
                </li>
                {p.pdf && (
                  <li>
                    <A href={p.pdf}>Fișă PDF<span className="sr">: {p.name}</span></A>
                  </li>
                )}
                {p.cad && (
                  <li>
                    <A href={p.cad}>Desen CAD<span className="sr">: {p.name}</span></A>
                  </li>
                )}
                <li>
                  <A href={p.source}>Pagina produsului<span className="sr">: {p.name}</span></A>
                </li>
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
