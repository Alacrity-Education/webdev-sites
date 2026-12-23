import Link from 'next/link'
import React from 'react'
import { countProducts, getLabs, labHref } from '@/data/site'
import { joined } from './Md'
import { count } from './price'

/** Every laboratory and workshop, in the groups of the menu. */
export const Labs: React.FC = async () => {
  const labs = await getLabs()
  return [...new Set(labs.map((l) => l.group))].map((g) => (
    <section className="labs" key={g}>
      <h2>{g}</h2>
      <ul>
        {labs
          .filter((l) => l.group === g)
          .map((l) => (
            <li key={l.slug}>
              <Link href={labHref(l)}>{l.title}</Link>
              <p>{joined(l.lead)}</p>
              {l.list && <small>{count(countProducts(l), 'Un echipament în listă', 'echipamente în listă')}</small>}
            </li>
          ))}
      </ul>
    </section>
  ))
}
