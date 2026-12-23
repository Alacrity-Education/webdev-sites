import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { joined } from '@/components/Md'
import { PageHead } from '@/components/PageHead'
import { ProductRows } from '@/components/ProductRows'
import { getCatalog, getGlobal, getSections } from '@/data/site'
import type { Contact, ListInfo } from '@/types'
import { formatDate } from '@/utilities/dates'
import { asksLot, CONFIRM_LOT } from '@/utilities/format'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ category: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getCatalog()).map((c) => ({ category: c.slug }))

const find = async ({ params }: Args) => {
  const { category } = await params
  const all = await getCatalog()
  const i = all.findIndex((c) => c.slug === category)
  return { c: all[i], next: all[(i + 1) % all.length]! }
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const { c } = await find(args)
  return c ? pageMetadata({ slug: `produse/${c.slug}`, title: c.title, meta: { description: `${c.title}. ${c.lead}` } }) : {}
}

export default async function CategoryPage(args: Args) {
  const { c, next } = await find(args)
  if (!c) notFound()
  const [sections, { date }, contact] = await Promise.all([getSections(c), getGlobal<ListInfo>('list'), getGlobal<Contact>('contact')])
  return (
    <>
      <PageHead lead={c.lead} title={c.title} trail={[{ label: 'Lista de prețuri', href: '/produse' }]}>
        {sections.length > 1 && (
          <nav aria-label="Pe această pagină" className="jump">
            <ul>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>
                    {joined(s.title)} <span>{s.products.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </PageHead>
      <div className="wrap category">
        <p className="list-date">
          Prețuri în lei, cu TVA inclus, și stoc la {joined(formatDate(date))}. Confirmați-le la comandă: <a href={contact.phone.href}>{contact.phone.label}</a>.
          {asksLot(c.slug) && ` ${CONFIRM_LOT}`}
        </p>
        {sections.map((s) => (
          <section id={s.id} key={s.id}>
            <h2>{joined(s.title)}</h2>
            <ProductRows products={s.products} />
          </section>
        ))}
        <p className="next">
          Categoria următoare: <a href={`/produse/${next.slug}`}>{next.title}</a>
        </p>
      </div>
    </>
  )
}
