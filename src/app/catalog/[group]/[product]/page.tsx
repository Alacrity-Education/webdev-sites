import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Confirm } from '@/components/Confirm'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Crumbs } from '@/components/RenderPage'
import { RequestButton } from '@/components/RequestButton'
import { SizeTable } from '@/components/SizeTable'
import { getCatalog, getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ group: string; product: string }> }

export const dynamicParams = false
export const generateStaticParams = async () =>
  (await getCatalog()).flatMap((g) => g.subs.flatMap((s) => (s.products ?? []).map((p) => ({ group: g.slug, product: p.slug }))))

const find = async ({ params }: Args) => {
  const { group, product } = await params
  const g = (await getCatalog()).find((x) => x.slug === group)
  const s = g?.subs.find((x) => x.products?.some((p) => p.slug === product))
  const p = s?.products?.find((x) => x.slug === product)
  return p ? { g: g!, s: s!, p } : null
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const f = await find(args)
  if (!f) return {}
  const { g, p } = f
  return pageMetadata({
    slug: `catalog/${g.slug}/${p.slug}`,
    title: p.title,
    meta: { description: `${p.title}. ${p.key.map(([k, v]) => `${k}: ${v}`).join(', ')}. Cereți prețul la Ebac Tehnic, 0248 212 177.` },
  })
}

const Dots: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="dots">
    {items.map((i) => (
      <li key={i}>{joined(i)}</li>
    ))}
  </ul>
)

export default async function ProductPage(args: Args) {
  const f = await find(args)
  if (!f) notFound()
  const { g, s, p } = f
  const c = await getGlobal<Contact>('contact')
  const others = s.products!.filter((x) => x !== p)
  return (
    <article className="wrap product">
      <Crumbs
        items={[
          { label: 'Catalog Online', href: '/catalog' },
          { label: g.title, href: `/catalog/${g.slug}` },
          { label: s.title, href: `/catalog/${g.slug}#${s.slug}` },
        ]}
      />
      <div className="product-top">
        <Picture media={p.image} priority />
        <div>
          <h1>{joined(p.title)}</h1>
          <dl className="key">
            {p.key.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{joined(v)}</dd>
              </div>
            ))}
          </dl>
          <p className="actions">
            {!p.sizes && <RequestButton item={p.title} main />}
            <a className={p.sizes ? 'btn' : 'btn btn-line'} href={c.phone.href}>
              Sunați: {c.phone.label}
            </a>
          </p>
        </div>
      </div>

      {(p.text || p.points || p.groups) && (
        <section>
          <h2>Descriere</h2>
          <div className="prose">
            {p.text?.map((t) => <p key={t}>{joined(t)}</p>)}
            {p.points && <Dots items={p.points} />}
            {p.groups?.map(([t, items]) => (
              <div key={t}>
                <h3>{t}</h3>
                <Dots items={items} />
              </div>
            ))}
          </div>
        </section>
      )}

      {p.sizes && (
        <section>
          <h2>Dimensiuni</h2>
          <p>
            {p.sizes.some((x) => x.l.length) ? 'Diametrul în stânga, lungimile în mm la dreapta. ' : ''}Apăsați dimensiunile dorite, iar ele intră în cererea de ofertă.
            {p.sizesNote && ` ${p.sizesNote}`}
          </p>
          <SizeTable sizes={p.sizes} title={p.title} />
        </section>
      )}

      {p.specs && (
        <section>
          <h2>Date tehnice</h2>
          <dl className="specs">
            {p.specs.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{joined(v)}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {p.table && (
        <section>
          <h2>Modele și date tehnice</h2>
          <table className="models">
            <thead>
              <tr>
                {p.table.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {p.table.rows.map(([k, ...v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  {v.map((x, i) => (
                    <td data-model={p.table!.head[i + 1]} key={i}>
                      {joined(x)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {p.set && (
        <section>
          <h2>Setul include</h2>
          <ul className="dots cols">
            {p.set.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </section>
      )}

      <Confirm official={p.official} />

      {others.length > 0 && (
        <nav aria-label="Din aceeași grupă" className="others">
          <h2>{joined(s.title)}</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/catalog/${g.slug}/${o.slug}`}>{joined(o.title)}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  )
}
