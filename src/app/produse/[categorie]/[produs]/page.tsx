import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CategoryNav } from '@/components/CategoryNav'
import { Trail } from '@/components/Hero'
import { A, joined, Md } from '@/components/Md'
import { OrderBar } from '@/components/OrderBar'
import { Picture } from '@/components/Picture'
import { categoryHref, getCategories, getCategory, productHref } from '@/data/site'
import { metadataFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ categorie: string; produs: string }> }

export const dynamicParams = false
export const generateStaticParams = async () =>
  (await getCategories()).flatMap((c) => c.products.map((p) => ({ categorie: c.slug, produs: p.slug })))

const find = async ({ params }: Args) => {
  const { categorie, produs } = await params
  const c = await getCategory(categorie)
  const i = c?.products.findIndex((p) => p.slug === produs) ?? -1
  return c && i >= 0 ? { c, i, p: c.products[i]! } : undefined
}

export default async function ProductPage(args: Args) {
  const hit = await find(args)
  if (!hit) notFound()
  const { c, i, p } = hit
  const columns = p.columns ?? ['Ambalaj', 'Conținut', 'Bucăți în ambalaj']
  const around = [c.products[i - 1], c.products[i + 1]]
  const full = p.label ? `${p.name} (${p.label})` : p.name
  return (
    <div className="wrap with-nav">
      <article className="with-nav-main">
        <Trail
          items={[
            { label: 'Produse', href: '/produse' },
            { label: c.title, href: categoryHref(c) },
          ]}
        />
        <div className="sheet">
          <div className="sheet-head">
            <h1>{joined(p.name)}</h1>
            {p.label && <p className="product-label">{p.label}</p>}
            <p className="lead">{joined(p.lead)}</p>
          </div>
          <div className="sheet-pictures">
            {p.images.map((m, k) => (
              <div className={k ? 'extra' : 'stand'} key={m.id}>
                <Picture media={m} priority={!k} />
              </div>
            ))}
          </div>
          <div className="sheet-text prose">
            {p.body.map((b, k) =>
              typeof b === 'string' ? (
                <p key={k}>
                  <Md>{b}</Md>
                </p>
              ) : (
                <ul className="bullets" key={k}>
                  {b.map((t) => (
                    <li key={t}>
                      <Md>{t}</Md>
                    </li>
                  ))}
                </ul>
              ),
            )}
          </div>
        </div>
        <h2 className="spec-title">Ambalare, după catalogul din 2007</h2>
        <table className="spec">
          <thead>
            <tr>
              {columns.map((t) => (
                <th key={t} scope="col">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {p.rows.map((r, k) => (
              <tr key={k}>
                <th scope="row">{r[0]}</th>
                {r.slice(1).map((v, j) => (
                  <td data-label={columns[j + 1]} key={j}>
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <OrderBar subject={`Comandă: ${full}`} title="Comandați acest produs" />
        <nav aria-label="Alte produse din categorie" className="around">
          {around.map(
            (q, k) =>
              q && (
                <p className={k ? 'next' : 'prev'} key={q.slug}>
                  <span>{k ? 'Următorul produs' : 'Produsul anterior'}</span>
                  <A href={productHref(c, q)}>{joined(q.name)}</A>
                </p>
              ),
          )}
        </nav>
      </article>
      <CategoryNav current={c.slug} />
    </div>
  )
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const hit = await find(args)
  if (!hit) return {}
  const { c, p } = hit
  return metadataFor(productHref(c, p), p.label ? `${p.name}, ${p.label}` : p.name, `${p.lead} ${c.title}, din catalogul Naturasan.`)
}
