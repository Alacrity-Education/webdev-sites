import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CategoryNav } from '@/components/CategoryNav'
import { Trail } from '@/components/Hero'
import { A, joined } from '@/components/Md'
import { OrderBar } from '@/components/OrderBar'
import { Picture } from '@/components/Picture'
import { getCategories, getCategory, productHref } from '@/data/site'
import { pdfNote } from '@/utilities/pdfNote'
import { metadataFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ categorie: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getCategories()).map((c) => ({ categorie: c.slug }))

export default async function CategoryPage({ params }: Args) {
  const c = await getCategory((await params).categorie)
  if (!c) notFound()
  return (
    <div className="wrap with-nav">
      <div className="with-nav-main">
        <Trail items={[{ label: 'Produse', href: '/produse' }]} />
        <h1>{joined(c.title)}</h1>
        <p className="lead">{joined(c.intro)}</p>
        <p className="pdf-line">
          <A href={c.pdf.url}>Pliantul categoriei</A> ({pdfNote(c.pdf)})
        </p>
        <ul className="products">
          {c.products.map((p) => (
            <li className="product" key={p.slug}>
              <div className="stand">{p.images[0] && <Picture media={{ ...p.images[0], alt: '' }} />}</div>
              <h2>
                <A href={productHref(c, p)}>{joined(p.name)}</A>
              </h2>
              {p.label && <p className="product-label">{p.label}</p>}
              <p>{joined(p.lead)}</p>
            </li>
          ))}
        </ul>
        <OrderBar subject={`Comandă: ${c.title}`} title="Comandați din această categorie" />
      </div>
      <CategoryNav current={c.slug} />
    </div>
  )
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const c = await getCategory((await params).categorie)
  return c ? metadataFor(`/produse/${c.slug}`, c.title, c.intro) : {}
}
