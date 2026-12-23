import React from 'react'
import { A } from '@/components/Md'
import { categoryHref, getCategories } from '@/data/site'
import { pdfNote } from '@/utilities/pdfNote'

/** The 13 leaflets, linked from the company's own site. */
export const Leaflets = async () => (
  <div className="wrap leaflets-wrap">
    <ul className="leaflets">
      {(await getCategories()).map((c) => (
        <li key={c.slug}>
          <h2>
            <A href={c.pdf.url}>{c.title}</A>
          </h2>
          <p>{pdfNote(c.pdf)}</p>
          <p>
            <A href={categoryHref(c)}>
              Produsele<span className="sr"> din categoria {c.title}</span> pe acest site
            </A>
          </p>
        </li>
      ))}
    </ul>
  </div>
)
