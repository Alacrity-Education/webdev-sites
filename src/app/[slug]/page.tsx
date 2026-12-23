import type { Metadata } from 'next'
import React from 'react'
import { Offer } from '@/components/Offer'
import { Sections } from '@/components/Products'
import { getContact, getGroups } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getGroups()).map((g) => ({ slug: g.slug }))
const find = async (args: Args) => {
  const { slug } = await args.params
  return (await getGroups()).find((g) => g.slug === slug)!
}

export default async function GroupPage(args: Args) {
  const [group, c] = await Promise.all([find(args), getContact()])
  return (
    <>
      <div className="wrap page-head">
        <h1>{group.title}</h1>
        <p className="lead">{group.lead}</p>
        <p className="dated">
          Catalog din {c.catalog}. Sunați înainte la <a href={c.phone.href}>{c.phone.label}</a> pentru modelele disponibile și preț.
        </p>
        <nav aria-label="Pe această pagină" className="jump">
          <ul>
            {group.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap">
        <Sections contact={c} group={group} />
      </div>
      <Offer />
    </>
  )
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const g = await find(args)
  return pageMetadata(`/${g.slug}`, g.title, `${g.lead} Telefon 0744 477 380.`)
}
