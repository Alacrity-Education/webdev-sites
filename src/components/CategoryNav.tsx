import React from 'react'
import { categoryHref, getCategories } from '@/data/site'
import { A } from './Md'

/** The 13 categories, beside the products on wide screens and under them on narrow ones. */
export const CategoryNav = async ({ current }: { current: string }) => (
  <nav aria-label="Categorii de produse" className="cat-nav">
    <h2>Categorii de produse</h2>
    <ul>
      {(await getCategories()).map((c) => (
        <li data-current={c.slug === current || undefined} key={c.slug}>
          <A href={categoryHref(c)}>{c.title}</A>
        </li>
      ))}
    </ul>
  </nav>
)
