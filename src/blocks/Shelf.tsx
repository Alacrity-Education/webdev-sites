import Link from 'next/link'
import React from 'react'
import { Picture } from '@/components/Picture'
import { joined } from '@/components/Md'
import { categoryHref, getCategories } from '@/data/site'

const count = (n: number) => `${n}${n > 19 ? ' de' : ''} produse`

/** The first screen: one product of each category on a shelf, which is the long bar of the logo. */
export const Shelf = async () => {
  const cats = await getCategories()
  return (
    <nav aria-label="Categorii de produse" className="wrap">
      <ul className="shelf">
        {cats.map((c, i) => (
          <li key={c.slug}>
            <Link href={categoryHref(c)}>
              <span className="shelf-item">
                <Picture media={{ ...c.shelf, alt: '' }} priority={i < 7} />
              </span>
              <span className="shelf-name">{joined(c.title)}</span>
              <span className="shelf-count">{count(c.products.length)}</span>
            </Link>
          </li>
        ))}
        <li className="shelf-all">
          <Link href="/produse">
            <span className="shelf-item">
              <span className="shelf-total">{cats.reduce((n, c) => n + c.products.length, 0)}</span>
            </span>
            <span className="shelf-name">Toate produsele</span>
            <span className="shelf-count">listă și căutare</span>
          </Link>
        </li>
      </ul>
      <p className="shelf-note">Gama este cea din catalogul din 2007. Sunați pentru produsele disponibile acum.</p>
    </nav>
  )
}
