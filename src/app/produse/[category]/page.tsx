import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { RangeTable } from '@/components/RangeTable'
import { PageHead } from '@/components/RenderPage'
import { getCatalog, getGlobal } from '@/data/site'
import type { Contact, Part, Range } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ category: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getCatalog()).map((c) => ({ category: c.slug }))

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const { category } = await params
  const c = (await getCatalog()).find((x) => x.slug === category)
  return c ? pageMetadata({ slug: `produse/${c.slug}`, title: c.title, meta: { description: `${c.title}: ${c.lead}` } }) : {}
}

/** Steel grades, each kept on one line. */
const Codes: React.FC<{ text: string }> = ({ text }) => (
  <span>
    {text.split(', ').map((c, i, all) => (
      <React.Fragment key={c}>
        <span className="code">
          {c}
          {i < all.length - 1 && ','}
        </span>{' '}
      </React.Fragment>
    ))}
  </span>
)

const Show: React.FC<{ part: Part; ranges: Range[]; first: boolean }> = ({ part: p, ranges, first }) => {
  switch (p.kind) {
    case 'text':
      return <Paragraphs text={p.text} />
    case 'heading':
      return <h2 id={p.id}>{joined(p.title)}</h2>
    case 'list':
      return (
        <ul className="dots">
          {p.items.map((i) => (
            <li key={i}>{joined(i)}</li>
          ))}
        </ul>
      )
    case 'range':
      return <RangeTable range={ranges.find((r) => r.id === p.range)!} />
    case 'photos':
      return (
        <div className="part-photos" data-count={p.images.length}>
          {p.images.map((m) => (
            <Picture key={m.id} media={m} priority={first} sizes={p.images.length > 1 ? '(min-width: 64rem) 26rem, 50vw' : '(min-width: 64rem) 53rem, 100vw'} />
          ))}
        </div>
      )
    case 'strip':
      return <Picture className="strip" media={p.image} sizes="" />
    case 'table':
      return (
        <>
          <table className="plain" data-stack={p.stack}>
            <thead>
              <tr>
                {p.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {p.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((v, i) =>
                    i ? (
                      <td data-label={p.head[i]} key={i}>
                        {p.stack ? <Codes text={v} /> : <Md>{v}</Md>}
                      </td>
                    ) : (
                      <th data-label={p.head[0]} key={i} scope="row">
                        {v}
                      </th>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {p.note && <p className="muted small">{p.note}</p>}
        </>
      )
  }
}

export default async function CategoryPage({ params }: Args) {
  const { category } = await params
  const [all, ranges, contact] = await Promise.all([getCatalog(), getGlobal<Range[]>('ranges'), getGlobal<Contact>('contact')])
  const c = all.find((x) => x.slug === category)
  if (!c) notFound()
  const anchors = c.body.filter((p) => p.kind === 'heading' && p.id)
  const mail = `mailto:${contact.email}?subject=${encodeURIComponent(`Cerere de ofertă: ${c.title}`)}`
  return (
    <>
      <PageHead hero={{ title: c.title, lead: c.lead }} up={{ label: 'Produse', href: '/produse' }} />
      <div className="wrap category">
        <article>
          {anchors.length > 3 && (
            <nav aria-label="Pe această pagină" className="chips">
              {anchors.map((p) => p.kind === 'heading' && (
                <a href={`#${p.id}`} key={p.id}>
                  {joined(p.title)}
                </a>
              ))}
            </nav>
          )}
          {c.body.map((p, i) => (
            <Show first={i < 2} key={i} part={p} ranges={ranges} />
          ))}
        </article>
        <aside>
          <div className="offer">
            <h2>Cereți o ofertă</h2>
            <p>
              <a className="big" href={contact.phone.href}>
                {contact.phone.label}
              </a>
            </p>
            <p>
              <a className="btn" href={mail}>
                Scrieți un e-mail
              </a>
            </p>
          </div>
          <nav aria-label="Toate grupele de produse">
            <ul>
              {all.map((x) => (
                <li key={x.slug}>
                  <Link aria-current={x === c ? 'page' : undefined} href={`/produse/${x.slug}`}>
                    {joined(x.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </>
  )
}
