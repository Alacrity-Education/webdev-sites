import Link from 'next/link'
import React from 'react'
import { Photo } from '@/components/Photo'
import { getCategories, getProducts } from '@/data/site'
import { lei } from '@/utilities/lei'
import { type Head, Section } from './Section'

/** Every product, one section per category of the menu. */
export async function Products() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])
  return (
    <div className="wrap shelves">
      {categories.map((c) => (
        <section className="shelf" id={c.id} key={c.id}>
          <h2>{c.name}</h2>
          <ul className="cards">
            {products
              .filter((p) => p.category === c.id)
              .map((p) => (
                <li id={`p${p.id}`} key={p.id}>
                  <Photo product={p} />
                  <h3>{p.name}</h3>
                  <p className="price">{lei(p.price)}</p>
                  {p.text && <p>{p.text}</p>}
                  {p.note && <p>{p.note}</p>}
                </li>
              ))}
          </ul>
        </section>
      ))}
      <p className="actions">
        <Link className="btn" href="/catalog">
          Cereți o ofertă
        </Link>
      </p>
    </div>
  )
}

/** The products with a recommended place of use, under that place. */
export async function Uses(head: Head) {
  const products = (await getProducts()).filter((p) => p.use)
  return (
    <Section {...head}>
      <ul className="cards">
        {products.map((p) => (
          <li className="linked" key={p.id}>
            <Photo product={p} />
            <h3>
              <Link href={`/produse#p${p.id}`}>{p.use}</Link>
            </h3>
            <p className="price">
              {p.name}, {lei(p.price)}
            </p>
            <p>{p.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** The four categories with the names of their products. */
export async function Kinds(head: Head) {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])
  return (
    <Section {...head}>
      <div className="kinds">
        {categories.map((c) => (
          <div key={c.id}>
            <h3>
              <Link href={`/produse#${c.id}`}>{c.name}</Link>
            </h3>
            <ul>
              {products
                .filter((p) => p.category === c.id)
                .map((p) => (
                  <li key={p.id}>
                    <Link href={`/produse#p${p.id}`}>{p.name}</Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
